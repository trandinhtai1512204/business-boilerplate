import { Controller, Get, Query, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuditService } from './audit.service';
import { ForbiddenException } from '@nestjs/common';

@Controller('audit')
@UseGuards(AuthGuard('jwt'))
export class AuditController {
  constructor(private auditService: AuditService) {}

  // GET /audit?tableName=workflow_requests&userId=xxx&take=50
  @Get()
  getLogs(
    @Request() req,
    @Query('tableName') tableName?: string,
    @Query('userId') userId?: string,
    @Query('take') take?: string,
  ) {
    if (req.user.role !== 'admin') {
      throw new ForbiddenException('Chỉ admin mới xem được audit log');
    }

    return this.auditService.getLogs(req.user, {
      tableName,
      userId,
      take: take ? parseInt(take) : 100,
    });
  }
}