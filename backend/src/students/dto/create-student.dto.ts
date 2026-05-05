import { IsString, IsEmail, IsOptional, IsDateString, MinLength } from 'class-validator';

export class CreateStudentDto {
  @IsString()
  ism: string;

  @IsString()
  familiya: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  parol: string;

  @IsOptional()
  @IsDateString()
  tugilgan_sana?: string;
}
