import { Test, TestingModule } from '@nestjs/testing';
import { CourseWiseStudentService } from './course-wise-student.service';

describe('CourseWiseStudentService', () => {
  let service: CourseWiseStudentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CourseWiseStudentService],
    }).compile();

    service = module.get<CourseWiseStudentService>(CourseWiseStudentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
