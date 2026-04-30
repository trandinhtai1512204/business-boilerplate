import {
  Injectable,
  ConflictException,
  ForbiddenException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { MailerService } from '@nestjs-modules/mailer';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcryptjs';

 
@Injectable()
export class UsersService {
  constructor(
    private prisma: PrismaService,
    private mailer: MailerService,
  ) {}
 
  async createUser(adminUser: any, dto: CreateUserDto) {
    // Chỉ admin mới tạo được user
    if (adminUser.role !== 'admin') {
      throw new ForbiddenException('Chỉ admin mới có quyền tạo tài khoản');
    }
 
    // Kiểm tra email đã tồn tại chưa
    const exists = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (exists) throw new ConflictException('Email đã được sử dụng');
 
    // Tạo mật khẩu tạm thời
    const tempPassword = Math.random().toString(36).slice(-8) + 'A1!';
    const hashed = await bcrypt.hash(tempPassword, 10);
 
    // Tạo user
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        name: dto.name,
        password: hashed,
        role: dto.role ?? 'member',
        organizationId: adminUser.organizationId,
      },
    });
 
    // Gửi email thông báo
    await this.mailer.sendMail({
      to: dto.email,
      subject: '🎉 Tài khoản của bạn đã được tạo',
      html: `
        <h2>Xin chào ${dto.name}!</h2>
        <p>Admin đã tạo tài khoản cho bạn.</p>
        <p><b>Email:</b> ${dto.email}</p>
        <p><b>Mật khẩu tạm:</b> ${tempPassword}</p>
        <p>Vui lòng đăng nhập và đổi mật khẩu ngay.</p>
      `,
    });
 
    const { password, ...result } = user;
    return result;
  }
 
  async getUsers(adminUser: any) {
    if (adminUser.role !== 'admin') {
      throw new ForbiddenException('Chỉ admin mới có quyền xem danh sách');
    }
 
    return this.prisma.user.findMany({
      where: { organizationId: adminUser.organizationId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        avatar: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }
  async getUserById(adminUser: any, id: string) {
  if (adminUser.role !== 'admin') {
    throw new ForbiddenException('Chỉ admin mới có quyền');
  }

  const user = await this.prisma.user.findFirst({
    where: { id, organizationId: adminUser.organizationId },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      avatar: true,
      isVerified: true,
      createdAt: true,
    },
  });

  if (!user) throw new NotFoundException('Không tìm thấy user');
  return user;
}

async updateUser(adminUser: any, id: string, dto: UpdateUserDto) {
  if (adminUser.role !== 'admin') {
    throw new ForbiddenException('Chỉ admin mới có quyền');
  }

  const user = await this.prisma.user.findFirst({
    where: { id, organizationId: adminUser.organizationId },
  });
  if (!user) throw new NotFoundException('Không tìm thấy user');

  const updated = await this.prisma.user.update({
    where: { id },
    data: {
      name: dto.name,
      role: dto.role,
    },
    select: {
      id: true, email: true, name: true, role: true, createdAt: true,
    },
  });

  return updated;
}

async deleteUser(adminUser: any, id: string) {
  if (adminUser.role !== 'admin') {
    throw new ForbiddenException('Chỉ admin mới có quyền');
  }

  if (adminUser.id === id) {
    throw new BadRequestException('Không thể xóa chính mình');
  }

  const user = await this.prisma.user.findFirst({
    where: { id, organizationId: adminUser.organizationId },
  });
  if (!user) throw new NotFoundException('Không tìm thấy user');

  await this.prisma.user.delete({ where: { id } });
  return { message: 'Xóa user thành công' };
}
}