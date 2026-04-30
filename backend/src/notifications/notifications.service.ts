import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotificationsService {
  constructor(private prisma: PrismaService) {}

  // Tạo notification (dùng nội bộ từ các module khác)
  async create(data: {
    userId: string;
    organizationId: string;
    type: string;
    title: string;
    message: string;
    refId?: string;
  }) {
    return this.prisma.notification.create({
      data: {
        userId: data.userId,
        type: data.type as any,
        title: data.title,
        message: data.message,
        data: data.refId ? { refId: data.refId } : {},
      },
    });
  }

  // Lấy danh sách thông báo của user
  async getNotifications(user: any) {
    return this.prisma.notification.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  // Đếm thông báo chưa đọc
  async getUnreadCount(user: any) {
    const count = await this.prisma.notification.count({
      where: { userId: user.id, read: false },
    });
    return { count };
  }

  // Đánh dấu 1 thông báo đã đọc
  async markAsRead(user: any, id: string) {
    return this.prisma.notification.updateMany({
      where: { id, userId: user.id },
      data: { read: true },
    });
  }

  // Đánh dấu tất cả đã đọc
  async markAllAsRead(user: any) {
    await this.prisma.notification.updateMany({
      where: { userId: user.id, read: false },
      data: { read: true },
    });
    return { message: 'Đã đánh dấu tất cả là đã đọc' };
  }

  // Xóa 1 thông báo
  async deleteNotification(user: any, id: string) {
    await this.prisma.notification.deleteMany({
      where: { id, userId: user.id },
    });
    return { message: 'Đã xóa thông báo' };
  }
}