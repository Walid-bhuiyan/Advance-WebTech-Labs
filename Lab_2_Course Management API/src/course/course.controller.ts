import {Controller,Get,Post,Put,Patch,Delete,Param,Body,UseInterceptors,UploadedFile,BadRequestException,ParseFilePipe} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { extname } from 'path';
import { CourseService } from './course.service.js';
import { CreateCourseDto } from './dto/create-course.dto.js';
import { UpdateCourseDto } from './dto/update-course.dto.js';

@Controller('course')
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @Get()
  async getAllCourses() {
    return await this.courseService.getAllCourses();
  }

  @Get(':id')
  async getCourseById(@Param('id') id: string) {
    return await this.courseService.getCourseById(id);
  }

  @Post()
  async createCourse(@Body() course: CreateCourseDto) {
    return await this.courseService.createCourse(course);
  }

  @Put(':id')
  async updateCourse(
    @Param('id') id: string,
    @Body() course: UpdateCourseDto,
  ) {
    return await this.courseService.updateCourse(id, course);
  }

  @Patch(':id')
  async patchCourse(
    @Param('id') id: string,
    @Body() course: UpdateCourseDto,
  ) {
    return await this.courseService.patchCourse(id, course);
  }

  @Delete(':id')
  async deleteCourse(@Param('id') id: string) {
    return await this.courseService.deleteCourse(id);
  }

  @Post(':id/upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(),
      limits: {
        fileSize: 2 * 1024 * 1024,
      },
      fileFilter: (req, file, callback) => {
        const allowedTypes = ['.jpg', '.jpeg', '.png', '.pdf'];
        const fileType = extname(file.originalname).toLowerCase();

        if (allowedTypes.includes(fileType)) {
          callback(null, true);
        } else {
          callback(
            new BadRequestException(
              'Only jpg, jpeg, png and pdf files are allowed',
            ),
            false,
          );
        }
      },
    }),
  )
  async uploadCourseMaterial(
    @Param('id') id: string,
    @UploadedFile(new ParseFilePipe()) file: Express.Multer.File,
  ) {
    return await this.courseService.uploadCourseMaterial(id, file);
  }
}