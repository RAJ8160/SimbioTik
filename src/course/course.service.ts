import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Course, CourseDocument } from '../../schemas/course.schema';
import { CourseDto } from '../../DTOs/course.dto';

@Injectable()
export class CourseService {
  constructor(@InjectModel(Course.name) private courseModel: Model<CourseDocument>) {}

  async getAllCourses(): Promise<Course[]> {
    return this.courseModel.find().exec();
  }

  async getCourseByCourseId(courseId: string): Promise<Course> {
    const course = await this.courseModel.findOne({ courseId }).exec();
    if (!course) {
      throw new NotFoundException(`Course with ID ${courseId} not found`);
    }
    return course;
  }

  async createCourse(courseDto: CourseDto): Promise<Course> {
    const existing = await this.courseModel.findOne({ courseId: courseDto.courseId }).exec();
    if (existing) {
        throw new ConflictException(`Course with ID ${courseDto.courseId} already exists`);
    }
    const createdCourse = new this.courseModel(courseDto);
    return createdCourse.save();
  }

  async updateCourse(courseId: string, courseDto: CourseDto): Promise<Course> {
    const updatedCourse = await this.courseModel
      .findOneAndUpdate({ courseId }, courseDto, { new: true })
      .exec();
    if (!updatedCourse) {
      throw new NotFoundException(`Course with ID ${courseId} not found`);
    }
    return updatedCourse;
  }

  async deleteCourse(courseId: string): Promise<any> {
    const result = await this.courseModel.findOneAndDelete({ courseId }).exec();
    if (!result) {
      throw new NotFoundException(`Course with ID ${courseId} not found`);
    }
    return { message: `Course ${courseId} deleted successfully` };
  }
}
