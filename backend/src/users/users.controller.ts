import {
  Controller, Post, Get, Patch,
  Delete, Body, Param, UseGuards, Request,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
@UseGuards(AuthGuard('jwt'))
export class UsersController {
  constructor(private usersService: UsersService) {}

  // POST /users
  @Post()
  createUser(@Request() req, @Body() dto: CreateUserDto) {
    return this.usersService.createUser(req.user, dto);
  }

  // GET /users
  @Get()
  getUsers(@Request() req) {
    return this.usersService.getUsers(req.user);
  }

  // GET /users/:id
  @Get(':id')
  getUserById(@Request() req, @Param('id') id: string) {
    return this.usersService.getUserById(req.user, id);
  }

  // PATCH /users/:id
  @Patch(':id')
  updateUser(@Request() req, @Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.usersService.updateUser(req.user, id, dto);
  }

  // DELETE /users/:id
  @Delete(':id')
  deleteUser(@Request() req, @Param('id') id: string) {
    return this.usersService.deleteUser(req.user, id);
  }
}