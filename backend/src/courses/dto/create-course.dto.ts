import { IsString, IsOptional, IsNumber, IsInt, Min } from 'class-validator';

export class CreateCourseDto {
  @IsString()
  nomi: string;

  @IsOptional()
  @IsString()
  tavsifi?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  narxi?: number;

  @IsOptional()
  @IsInt()
  teacher_id?: number;

  @IsOptional()
  @IsInt()
  category_id?: number;

  @IsOptional()
  @IsString()
  daraja?: string;
}
