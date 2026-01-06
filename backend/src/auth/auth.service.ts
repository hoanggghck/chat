import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async login(username: string, password: string) {
    if (username !== 'admin' || password !== '123456') {
      throw new UnauthorizedException('Sai tài khoản hoặc mật khẩu');
    }

    const payload = {
      sub: 1,
      username,
    };

    return {
      accessToken: this.jwtService.sign(payload),
    };
  }
}
