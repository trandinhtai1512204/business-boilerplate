import {
  Controller, Get, Patch, Delete,
  Param, UseGuards, Request,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { NotificationsService } from './notifications.service';

@Controller('notifications')
@UseGuards(AuthGuard('jwt'))
export class NotificationsController {
  constructor(private notificationsService: NotificationsService) {}

  // GET /notifications
  @Get()
  getNotifications(@Request() req) {
    return this.notificationsService.getNotifications(req.user);
  }

  // GET /notifications/unread-count
  @Get('unread-count')
  getUnreadCount(@Request() req) {
    return this.notificationsService.getUnreadCount(req.user);
  }

  // PATCH /notifications/read-all
  @Patch('read-all')
  markAllAsRead(@Request() req) {
    return this.notificationsService.markAllAsRead(req.user);
  }

  // PATCH /notifications/:id/read
  @Patch(':id/read')
  markAsRead(@Request() req, @Param('id') id: string) {
    return this.notificationsService.markAsRead(req.user, id);
  }

  // DELETE /notifications/:id
  @Delete(':id')
  deleteNotification(@Request() req, @Param('id') id: string) {
    return this.notificationsService.deleteNotification(req.user, id);
  }
}