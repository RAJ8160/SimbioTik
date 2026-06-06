import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { CourseService } from './course.service';
import { CourseDto } from '../../DTOs/course.dto';
import { AuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/guards/roles.decorator';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Courses')
@ApiBearerAuth()
@Controller('course')
@UseGuards(AuthGuard, RolesGuard)
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @Get()
  @Roles('admin', 'student')
  async getAllCourses() {
    return this.courseService.getAllCourses();
  }

  @Get(':courseId')
  @Roles('admin', 'student')
  async getCourse(@Param('courseId') courseId: string) {
    return this.courseService.getCourseByCourseId(courseId);
  }

  @Post()
  @Roles('admin')
  async createCourse(@Body() courseDto: CourseDto) {
    return this.courseService.createCourse(courseDto);
  }

  @Put(':courseId')
  @Roles('admin')
  async updateCourse(@Param('courseId') courseId: string, @Body() courseDto: CourseDto) {
    return this.courseService.updateCourse(courseId, courseDto);
  }

  @Delete(':courseId')
  @Roles('admin')
  async deleteCourse(@Param('courseId') courseId: string) {
    return this.courseService.deleteCourse(courseId);
  }
}
