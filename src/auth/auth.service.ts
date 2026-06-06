import { Injectable, UnauthorizedException, ConflictException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { UserDto } from '../../DTOs/user.dto';
import { LoginDto } from '../../DTOs/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  async registerUser(userDto: UserDto) {
    const existingUser = await this.userService.findByEmail(userDto.email);
    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    const newUser = await this.userService.createUser({
      ...userDto,
      userRole: userDto.userRole || 'student',
    });

    return {
      message: 'User registered successfully',
      userId: (newUser as any)._id,
    };
  }

  async loginUser(loginDto: LoginDto) {
    const user = await this.userService.findByEmail(loginDto.email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: (user as any)._id, email: user.email, role: user.userRole };
    return {
      access_token: await this.jwtService.signAsync(payload),
      user: {
          id: (user as any)._id,
          name: user.name,
          email: user.email,
          role: user.userRole
      }
    };
  }
}
