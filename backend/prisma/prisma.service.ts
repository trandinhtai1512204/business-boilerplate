import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const TRACKED_TABLES = ['users', 'workflow_requests', 'organizations'];

@Injectable()
export class PrismaService extends PrismaClient
  implements OnModuleInit, OnModuleDestroy {

  async onModuleInit() {
    await this.$connect();
    this.$use(async (params, next) => {
      const before = Date.now();
      const result = await next(params);
      const after = Date.now();

      if (
        TRACKED_TABLES.includes(params.model?.toLowerCase() ?? '') &&
        ['create', 'update', 'delete'].includes(params.action)
      ) {
        console.log(
          `[Audit] ${params.action} on ${params.model} — ${after - before}ms`,
        );
      }

      return result;
    });
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}