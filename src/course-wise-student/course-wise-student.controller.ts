import { Controller, Post, Get, Body, Param, UseGuards } from '@nestjs/common';
import { CourseWiseStudentService } from './course-wise-student.service';
import { EnrollmentDto } from '../../DTOs/enrollment.dto';
import { AuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/guards/roles.decorator';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Enrollments & Course Discovery')
@ApiBearerAuth()
@Controller('course-wise-student')
@UseGuards(AuthGuard, RolesGuard)
export class CourseWiseStudentController {
  constructor(private readonly enrollmentService: CourseWiseStudentService) {}

  @Get('available-courses')
  @Roles('admin', 'student')
  @ApiOperation({ summary: 'View all courses available for enrollment' })
  async viewCourses() {
    return this.enrollmentService.getAllCoursesForDiscovery();
  }

  @Get('course-details/:courseId')
  @Roles('admin', 'student')
  @ApiOperation({ summary: 'Get details of a specific course' })
  async getCourseDetails(@Param('courseId') courseId: string) {
    return this.enrollmentService.getCourseDetailsForStudent(courseId);
  }

  @Post('enroll')
  @Roles('admin', 'student')
  @ApiOperation({ summary: 'Enroll in a course' })
  async enroll(@Body() enrollmentDto: EnrollmentDto) {
    return this.enrollmentService.enrollStudent(enrollmentDto);
  }

  @Get('my-enrollments/:studentId')
  @Roles('admin', 'student')
  @ApiOperation({ summary: 'View courses a student is enrolled in' })
  async getCourses(@Param('studentId') studentId: string) {
    return this.enrollmentService.getCoursesForStudent(studentId);
  }

  @Get('course-roster/:courseId')
  @Roles('admin')
  @ApiOperation({ summary: 'View all students enrolled in a course' })
  async getStudents(@Param('courseId') courseId: string) {
    return this.enrollmentService.getStudentsInCourse(courseId);
  }
}
