import { IsString, IsEmail, IsOptional, IsInt, Min } from 'class-validator';

export class CreateTeacherDto {
  @IsString()
  ism: string;

  @IsString()
  familiya: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  mutaxassislik?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  tajriba_yillari?: number;

  @IsOptional()
  @IsString()
  bio?: string;
}
