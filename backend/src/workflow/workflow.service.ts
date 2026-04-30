import {
  Injectable,
  ForbiddenException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateWorkflowDto } from './dto/create-workflow.dto';
import { UpdateWorkflowDto } from './dto/update-workflow.dto';
import { NotificationsService } from '../notifications/notifications.service';
import { AuditService } from '../audit/audit.service';


@Injectable()
export class WorkflowService {
  constructor(
  private prisma: PrismaService,
  private notifications: NotificationsService,
  private audit: AuditService,
) {}

  // Tạo request mới
  async createRequest(user: any, dto: CreateWorkflowDto) {
    const request = await this.prisma.workflowRequest.create({
      data: {
        title: dto.title,
        type: dto.type,
        data: dto.data,
        notes: dto.notes,
        organizationId: user.organizationId,
        requesterId: user.id,
        approverId: dto.approverId ?? null,
        status: 'pending',
      },
      include: {
        requester: { select: { id: true, name: true, email: true } },
        approver:  { select: { id: true, name: true, email: true } },
      },
    });
    await this.audit.log({
  userId: user.id,
  organizationId: user.organizationId,
  action: 'CREATE',
  tableName: 'workflow_requests',
  recordId: request.id,
  newData: request,
});

    return request;
  }

  // Lấy danh sách request (admin/manager thấy tất cả, member thấy của mình)
  async getRequests(user: any, status?: string) {
    const where: any = { organizationId: user.organizationId };

    if (user.role === 'member') {
      where.requesterId = user.id;
    }

    if (status) {
      where.status = status;
    }

    return this.prisma.workflowRequest.findMany({
      where,
      include: {
        requester: { select: { id: true, name: true, email: true } },
        approver:  { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Lấy chi tiết 1 request
  async getRequestById(user: any, id: string) {
    const request = await this.prisma.workflowRequest.findFirst({
      where: { id, organizationId: user.organizationId },
      include: {
        requester: { select: { id: true, name: true, email: true } },
        approver:  { select: { id: true, name: true, email: true } },
      },
    });

    if (!request) throw new NotFoundException('Không tìm thấy request');

    // Member chỉ xem được request của mình
    if (user.role === 'member' && request.requesterId !== user.id) {
      throw new ForbiddenException('Không có quyền xem request này');
    }

    return request;
  }

  // Approve hoặc Reject request
  async updateRequestStatus(user: any, id: string, dto: UpdateWorkflowDto) {
    const request = await this.prisma.workflowRequest.findFirst({
      where: { id, organizationId: user.organizationId },
    });

    if (!request) throw new NotFoundException('Không tìm thấy request');

    // Chỉ admin, manager hoặc approver được duyệt
    const canApprove =
      user.role === 'admin' ||
      user.role === 'manager' ||
      request.approverId === user.id;

    if (!canApprove) {
      throw new ForbiddenException('Không có quyền duyệt request này');
    }

    if (request.status !== 'pending') {
      throw new BadRequestException('Request này đã được xử lý rồi');
    }

    const updated = await this.prisma.workflowRequest.update({
      where: { id },
      data: {
        status: dto.status as any,
        rejectedReason: dto.rejectedReason ?? null,
        approvedAt: dto.status === 'approved' ? new Date() : null,
        rejectedAt: dto.status === 'rejected' ? new Date() : null,
        approverId: user.id,
      },
      include: {
        requester: { select: { id: true, name: true, email: true } },
        approver:  { select: { id: true, name: true, email: true } },
      },
    });
    // Gửi notification cho người tạo request
await this.notifications.create({
  userId: request.requesterId,
  organizationId: request.organizationId,
  type: dto.status === 'approved' ? 'workflow_approved' : 'workflow_rejected',
  title: dto.status === 'approved' ? '✅ Request đã được duyệt' : '❌ Request bị từ chối',
  message: dto.status === 'approved'
    ? `Request "${request.title}" đã được duyệt`
    : `Request "${request.title}" bị từ chối. Lý do: ${dto.rejectedReason ?? 'Không có'}`,
  refId: request.id,
});
await this.audit.log({
  userId: user.id,
  organizationId: user.organizationId,
  action: 'UPDATE',
  tableName: 'workflow_requests',
  recordId: id,
  oldData: { status: request.status },
  newData: { status: dto.status },
});

    return updated;
  }

  // Huỷ request (chỉ người tạo mới huỷ được)
  async cancelRequest(user: any, id: string) {
    const request = await this.prisma.workflowRequest.findFirst({
      where: { id, organizationId: user.organizationId },
    });

    if (!request) throw new NotFoundException('Không tìm thấy request');

    if (request.requesterId !== user.id) {
      throw new ForbiddenException('Chỉ người tạo mới có thể huỷ');
    }

    if (request.status !== 'pending') {
      throw new BadRequestException('Chỉ có thể huỷ request đang pending');
    }

    return this.prisma.workflowRequest.update({
      where: { id },
      data: { status: 'cancelled' },
    });
  }
}