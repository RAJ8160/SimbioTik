import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CourseWiseStudentController } from './course-wise-student.controller';
import { CourseWiseStudentService } from './course-wise-student.service';
import { Enrollment, EnrollmentSchema } from '../../schemas/enrollment.schema';
import { CourseModule } from '../course/course.module';
import { UserModule } from '../user/user.module';
import { Course, CourseSchema } from '../../schemas/course.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Enrollment.name, schema: EnrollmentSchema },
      { name: Course.name, schema: CourseSchema }, // Need to access Course model for capacity check
    ]),
    CourseModule,
    UserModule,
  ],
  controllers: [CourseWiseStudentController],
  providers: [CourseWiseStudentService],
})
export class CourseWiseStudentModule {}
