import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
 
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}
 
  // POST /auth/login
  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }
 
  // GET /auth/me
  @UseGuards(AuthGuard('jwt'))
  @Get('me')
  me(@Request() req) {
    return this.authService.me(req.user.id);
  }
 
  // POST /auth/change-password
  @UseGuards(AuthGuard('jwt'))
  @Post('change-password')
  changePassword(@Request() req, @Body() dto: ChangePasswordDto) {
    return this.authService.changePassword(req.user.id, dto);
  }
}