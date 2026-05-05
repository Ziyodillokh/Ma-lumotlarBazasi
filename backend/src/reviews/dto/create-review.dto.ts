import { IsInt, IsString, IsOptional, Min, Max } from 'class-validator';

export class CreateReviewDto {
  @IsInt()
  student_id: number;

  @IsInt()
  course_id: number;

  @IsInt()
  @Min(1)
  @Max(5)
  baho: number;

  @IsOptional()
  @IsString()
  izoh?: string;
}
