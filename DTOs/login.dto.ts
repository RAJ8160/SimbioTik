import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
    @ApiProperty({ example: 'john@example.com', description: 'The registered email of the user' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'password123', description: 'The user password' })
    @IsNotEmpty()
    @MinLength(6)
    password: string;
}
