import {
  Controller, Get, Post, Patch, Delete,
  Body, Param, Query, UseGuards, Request,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { WorkflowService } from './workflow.service';
import { CreateWorkflowDto } from './dto/create-workflow.dto';
import { UpdateWorkflowDto } from './dto/update-workflow.dto';

@Controller('workflow')
@UseGuards(AuthGuard('jwt'))
export class WorkflowController {
  constructor(private workflowService: WorkflowService) {}

  // POST /workflow
  @Post()
  createRequest(@Request() req, @Body() dto: CreateWorkflowDto) {
    return this.workflowService.createRequest(req.user, dto);
  }

  // GET /workflow?status=pending
  @Get()
  getRequests(@Request() req, @Query('status') status?: string) {
    return this.workflowService.getRequests(req.user, status);
  }

  // GET /workflow/:id
  @Get(':id')
  getRequestById(@Request() req, @Param('id') id: string) {
    return this.workflowService.getRequestById(req.user, id);
  }

  // PATCH /workflow/:id/status
  @Patch(':id/status')
  updateStatus(@Request() req, @Param('id') id: string, @Body() dto: UpdateWorkflowDto) {
    return this.workflowService.updateRequestStatus(req.user, id, dto);
  }

  // DELETE /workflow/:id/cancel
  @Delete(':id/cancel')
  cancelRequest(@Request() req, @Param('id') id: string) {
    return this.workflowService.cancelRequest(req.user, id);
  }
}