import { IsString, IsNotEmpty, IsEmail, IsNumber, IsEnum, IsEmpty } from 'class-validator';
import { Max, Min } from 'class-validator';

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    fullName: string;

    @IsNumber()
    @Min(10)
    @Max(99)
    @IsNotEmpty()
    age: number;   

    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsEnum(['frontend', 'backend', 'designer'])
    @IsNotEmpty()
    role: string;

    @IsString()
    @IsNotEmpty()
    password: string;
}
