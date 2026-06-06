import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Enrollment, EnrollmentDocument } from '../../schemas/enrollment.schema';
import { Course, CourseDocument } from '../../schemas/course.schema';
import { EnrollmentDto } from '../../DTOs/enrollment.dto';

@Injectable()
export class CourseWiseStudentService {
  constructor(
    @InjectModel(Enrollment.name) private enrollmentModel: Model<EnrollmentDocument>,
    @InjectModel(Course.name) private courseModel: Model<CourseDocument>,
  ) {}

  async enrollStudent(enrollmentDto: EnrollmentDto): Promise<Enrollment> {
    const { studentId, courseId } = enrollmentDto;

    // 1. Find course by custom courseId
    const course = await this.courseModel.findOne({ courseId }).exec();
    if (!course) {
      throw new NotFoundException(`Course with ID ${courseId} not found`);
    }

    const courseObjectId = (course as any)._id;

    // 2. Check if course is at capacity
    const currentEnrollmentCount = await this.enrollmentModel.countDocuments({ courseId: courseObjectId }).exec();
    if (currentEnrollmentCount >= course.capacity) {
      throw new BadRequestException('Course has already reached its maximum capacity');
    }

    // 3. Check if already enrolled
    const existingEnrollment = await this.enrollmentModel.findOne({ 
        studentId: new Types.ObjectId(studentId), 
        courseId: courseObjectId 
    }).exec();
    
    if (existingEnrollment) {
      throw new ConflictException('Student is already enrolled in this course');
    }

    // 4. Create enrollment (storing ObjectIds in DB)
    const newEnrollment = new this.enrollmentModel({
        studentId: new Types.ObjectId(studentId),
        courseId: courseObjectId
    });
    return newEnrollment.save();
  }

  async getStudentsInCourse(courseId: string) {
    const course = await this.courseModel.findOne({ courseId }).exec();
    if (!course) throw new NotFoundException('Course not found');
    
    return this.enrollmentModel.find({ courseId: (course as any)._id }).populate('studentId').exec();
  }

  async getCoursesForStudent(studentId: string) {
    return this.enrollmentModel.find({ studentId: new Types.ObjectId(studentId) }).populate('courseId').exec();
  }

  async getAllCoursesForDiscovery() {
    return this.courseModel.find().exec();
  }

  async getCourseDetailsForStudent(courseId: string) {
    const course = await this.courseModel.findOne({ courseId }).exec();
    if (!course) throw new NotFoundException('Course not found');
    return course;
  }
}
