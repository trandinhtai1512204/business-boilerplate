import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuditService {
  constructor(private prisma: PrismaService) {}

  // Ghi log (dùng nội bộ từ các module khác)
  async log(data: {
    userId?: string;
    organizationId?: string;
    action: string;
    tableName?: string;
    recordId?: string;
    oldData?: any;
    newData?: any;
    ipAddress?: string;
    userAgent?: string;
  }) {
    return this.prisma.auditLog.create({ data });
  }

  // Lấy danh sách log (chỉ admin)
  async getLogs(user: any, filters?: {
    tableName?: string;
    userId?: string;
    take?: number;
  }) {
    const where: any = { organizationId: user.organizationId };

    if (filters?.tableName) where.tableName = filters.tableName;
    if (filters?.userId)    where.userId    = filters.userId;

    return this.prisma.auditLog.findMany({
      where,
      include: {
        user: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: filters?.take ?? 100,
    });
  }
}