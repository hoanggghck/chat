import { Room } from 'src/rooms/entities/room.entities';
import { User } from 'src/user/entities/user.entities';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';


@Entity('messages')
export class Message {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('text')
  content: string;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ default: 'sent' })
  status: 'sent' | 'delivered' | 'seen';

 @ManyToOne(() => User, { eager: true })
  sender: User;

  // Liên kết tới phòng chat
  @ManyToOne(() => Room, (room) => room.messages, { onDelete: 'CASCADE' })
  room: Room;
  
}