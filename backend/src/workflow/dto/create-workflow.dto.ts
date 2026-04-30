import { IsString, IsEnum, IsOptional, IsObject } from 'class-validator';

enum WorkflowType {
  leave_request = 'leave_request',
  expense = 'expense',
  purchase = 'purchase',
  custom = 'custom',
}

export class CreateWorkflowDto {
  @IsString()
  title: string;

  @IsEnum(WorkflowType)
  type: string;

  @IsObject()
  data: Record<string, any>;

  @IsString()
  @IsOptional()
  approverId?: string;

  @IsString()
  @IsOptional()
  notes?: string;
}