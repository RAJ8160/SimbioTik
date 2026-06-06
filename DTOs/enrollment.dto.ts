import { IsMongoId, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class EnrollmentDto {
    @ApiProperty({ example: '60d5ecb8b394d20f342a3eaa', description: 'The MongoDB ObjectId of the student' })
    @IsNotEmpty()
    @IsMongoId()
    studentId: string;

    @ApiProperty({ example: 'CS101', description: 'The custom Course ID' })
    @IsNotEmpty()
    @IsString()
    courseId: string;
}
