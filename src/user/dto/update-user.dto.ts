import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { IsString, IsNotEmpty, IsEmail, IsNumber, IsEnum, Min, Max } from 'class-validator';

export class UpdateUserDto extends PartialType(CreateUserDto) {
    @IsString()
    fullName: string;

    @IsNumber()
    @Min(10)
    @Max(99)
    age: number;

    @IsString()
    email: string;

    @IsString()
    role: string;
}
