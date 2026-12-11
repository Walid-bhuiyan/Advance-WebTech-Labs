import { Controller,Get,Post,Body } from '@nestjs/common';
import { EnrollmentService } from './enrollment.service.js';
@Controller('enrollment')
export class EnrollmentController {
  constructor(private readonly enrollmentService: EnrollmentService) {}

  @Get()
  async getEnrollments() {
    return await this.enrollmentService.getEnrollments();
  }

  @Post()
  async enrollStudent(
    @Body() enrollment: { studentName: string; courseId: string },
  ) {
    return await this.enrollmentService.enrollStudent(
      enrollment.studentName,
      enrollment.courseId,
    );
  }
}
