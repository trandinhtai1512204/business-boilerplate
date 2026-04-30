import { IsString, IsEnum, IsOptional } from 'class-validator';

enum WorkflowStatus {
  approved = 'approved',
  rejected = 'rejected',
  cancelled = 'cancelled',
}

export class UpdateWorkflowDto {
  @IsEnum(WorkflowStatus)
  status: string;

  @IsString()
  @IsOptional()
  rejectedReason?: string;
}