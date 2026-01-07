import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/user/entities/user.entities';
import * as bcrypt from 'bcrypt';
import { LoginUserDto } from './dto/login-user.dto';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,

    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async login(dto: LoginUserDto) {
    const userFound = await this.userRepo.findOne({ where: { username: dto.username }, select: ['id', 'username', 'password'], });
    if (!userFound) {
      throw new UnauthorizedException('User not exists!');
    }
    const passwordMatch = await bcrypt.compare(dto.password, userFound.password);
    if (!passwordMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return {
      accessToken: this.jwtService.sign({ sub: userFound.id, username: userFound.username }),
    };
  }

  async register(dto: RegisterDto) {
    
    const userFound = await this.userRepo.findOne({ where: { username: dto.username } });
    if (userFound) {
      throw new UnauthorizedException('Username already exists');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);

    const newUser = this.userRepo.create({
      username: dto.username,
      password: passwordHash,
    });
    
    await this.userRepo.save(newUser);

    return {
      accessToken: this.jwtService.sign({ sub: newUser.id, username: newUser.username }),
    };
  }
}
