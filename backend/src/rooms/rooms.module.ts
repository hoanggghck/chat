import { Module } from '@nestjs/common';
import { RoomsService } from './rooms.service';
import { RoomsController } from './rooms.controller';
import { User } from 'src/user/entities/user.entities';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Room } from './entities/room.entities';

@Module({
  imports: [
    TypeOrmModule.forFeature([Room, User]),
  ],
  controllers: [RoomsController],
  providers: [RoomsService],
})
export class RoomsModule {}
