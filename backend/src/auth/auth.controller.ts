import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { Public } from 'src/decorators/public.decorator';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Public()
  @Post('login')
  login(
    @Body() body: LoginUserDto,
  ) {
    return this.authService.login(body);
  }

  @Public()
  @Post('register')
  register(
    @Body() body: RegisterDto,
  ) {
    return this.authService.register(body);
  }
}
