import { Controller,Post,Body } from '@nestjs/common';
import { NotificationService } from './notification.service.js';
@Controller('notification')
export class NotificationController {
    constructor(private readonly notificationService: NotificationService){}

  @Post('send')
  async sendNotification(
    @Body() notification: { studentName: string; message: string },
  ) {
    return await this.notificationService.sendNotification(
      notification.studentName,
      notification.message,
    );
  }

  @Post('check')
  async checkEnrollmentAndNotify(
    @Body() notification: { studentName: string; courseId: string },
  ) {
    return await this.notificationService.checkEnrollmentAndNotify(
      notification.studentName,
      notification.courseId,
    );
  }


}
