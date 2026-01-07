import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginUserDto {
    @IsNotEmpty()
    @IsString()
    username: string;
    
    @IsNotEmpty()
    @MinLength(6)
    password: string;

}
