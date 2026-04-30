import { IsString, IsEnum, IsOptional } from 'class-validator';

enum UserRole {
  admin = 'admin',
  manager = 'manager',
  member = 'member',
}

export class UpdateUserDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsEnum(UserRole)
  @IsOptional()
  role?: UserRole;
}