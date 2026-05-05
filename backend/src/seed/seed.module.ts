import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedService } from './seed.service';

import { Student } from '../students/student.entity';
import { Teacher } from '../teachers/teacher.entity';
import { Category } from '../categories/category.entity';
import { Course } from '../courses/course.entity';
import { Lesson } from '../lessons/lesson.entity';
import { Enrollment } from '../enrollments/enrollment.entity';
import { Review } from '../reviews/review.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Student,
      Teacher,
      Category,
      Course,
      Lesson,
      Enrollment,
      Review,
    ]),
  ],
  providers: [SeedService],
})
export class SeedModule {}
