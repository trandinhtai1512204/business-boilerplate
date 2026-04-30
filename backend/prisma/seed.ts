import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // 1. Tạo Organization
  const org = await prisma.organization.create({
    data: {
      name: 'Công ty Demo',
      slug: 'cong-ty-demo',
      plan: 'free',
    },
  });

  // 2. Tạo Admin
  const hashed = await bcrypt.hash('Admin@123456', 10);
  const admin = await prisma.user.create({
    data: {
      email: 'admin@demo.com',
      password: hashed,
      name: 'Super Admin',
      role: 'admin',
      organizationId: org.id,
    },
  });

  console.log('✅ Seed xong!');
  console.log('📧 Email:', admin.email);
  console.log('🔑 Password: Admin@123456');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());