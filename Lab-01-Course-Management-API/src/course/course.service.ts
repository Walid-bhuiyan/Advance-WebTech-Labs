import { Injectable } from '@nestjs/common';
@Injectable()
export class CourseService {
    getAllCourses() {
    return 'Get All Courses - from service';
  }

  getCourseById(id: string) {
    return `Get Course with ID: ${id} - from service`;
  }

  createCourse() {
    return 'Create Course - from service';
  }

  updateCourse(id: string) {
    return `Update Course ${id} - from service`;
  }

  patchCourse(id: string) {
    return `Patch Course ${id} - from service`;
  }

  deleteCourse(id: string) {
    return `Delete Course ${id} - from service`;
  }
}

