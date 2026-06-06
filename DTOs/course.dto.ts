import { IsNotEmpty, IsString, IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CourseDto {
    @ApiProperty({ example: 'CS101', description: 'Unique identifier for the course' })
    @IsNotEmpty()
    @IsString()
    courseId: string;

    @ApiProperty({ example: 'Introduction to Computer Science', description: 'The name of the course' })
    @IsNotEmpty()
    @IsString()
    courseName: string;

    @ApiProperty({ example: 30, description: 'Maximum number of students allowed in the course' })
    @IsNotEmpty()
    @IsNumber()
    @Min(1)
    capacity: number;
}
