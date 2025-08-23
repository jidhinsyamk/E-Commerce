import { Body, Controller, Post, Get, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService
  ) {}

  @Post('register')
  async register(@Body() body: { email: string; password: string; fullName: string }) {
    const user = await this.usersService.createUser(body);
    return this.authService.signToken(user);
  }

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    const user = await this.authService.validateUser(body.email, body.password);
    return this.authService.signToken(user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('verify')
  async verifyToken(@Request() req: any) {
    const user = await this.usersService.findByEmail(req.user.email);
    if (!user) {
      throw new Error('User not found');
    }
    return { user: { id: user.id, email: user.email, fullName: user.fullName, role: user.role } };
  }
}
