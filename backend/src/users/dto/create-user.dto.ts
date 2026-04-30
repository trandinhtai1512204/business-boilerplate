import { IsEmail, IsString, IsEnum, IsOptional } from 'class-validator';

enum UserRole {
  admin = 'admin',
  manager = 'manager',
  member = 'member',
}

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  name: string;

  @IsEnum(UserRole)
  @IsOptional()
  role?: UserRole;
}