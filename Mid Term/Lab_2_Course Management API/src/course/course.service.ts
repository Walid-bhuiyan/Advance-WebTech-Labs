
import { Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto.js';
import { UpdateCourseDto } from './dto/update-course.dto.js';
import { promises as fs } from 'fs';

@Injectable()
export class CourseService {
  getAllCourses() {
    return {
      message: 'All courses fetched successfully',
      data: [],
    };
  }

  getCourseById(id: string) {
    return {
      message: 'Course fetched successfully',
      id: id,
    };
  }

  createCourse(course: CreateCourseDto) {
    return {
      message: 'Course created successfully',
      data: course,
    };
  }

  updateCourse(id: string, course: UpdateCourseDto) {
    return {
      message: 'Course updated successfully',
      id: id,
      data: course,
    };
  }

  patchCourse(id: string, course: UpdateCourseDto) {
    return {
      message: 'Course patched successfully',
      id: id,
      updatedFields: Object.keys(course),
    };
  }

  deleteCourse(id: string) {
    return {
      message: 'Course deleted successfully',
      id: id,
    };
  }

  async uploadCourseMaterial(id: string, file: Express.Multer.File) {
    const fileName = Date.now() + '-' + file.originalname;
    const destination = './uploads';
    const filePath = `${destination}/${fileName}`;

    await fs.mkdir(destination, { recursive: true });
    await fs.writeFile(filePath, file.buffer);

    return {
      message: 'Material uploaded successfully',
      courseId: id,
      filename: fileName,
      path: `uploads/${fileName}`,
    };
  }
}
