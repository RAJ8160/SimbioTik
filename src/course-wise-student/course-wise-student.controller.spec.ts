import { Test, TestingModule } from '@nestjs/testing';
import { CourseWiseStudentController } from './course-wise-student.controller';

describe('CourseWiseStudentController', () => {
  let controller: CourseWiseStudentController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CourseWiseStudentController],
    }).compile();

    controller = module.get<CourseWiseStudentController>(CourseWiseStudentController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
