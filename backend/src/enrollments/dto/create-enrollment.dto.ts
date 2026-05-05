import { IsInt, IsOptional, IsString, IsNumber, Min, Max } from 'class-validator';

export class CreateEnrollmentDto {
  @IsInt()
  student_id: number;

  @IsInt()
  course_id: number;

  @IsOptional()
  @IsString()
  holati?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  tugallash_foizi?: number;
}
