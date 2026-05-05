import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';

import { Student } from './students/student.entity';
import { Teacher } from './teachers/teacher.entity';
import { Course } from './courses/course.entity';
import { Category } from './categories/category.entity';
import { Lesson } from './lessons/lesson.entity';
import { Enrollment } from './enrollments/enrollment.entity';
import { Review } from './reviews/review.entity';

import { StudentsModule } from './students/students.module';
import { TeachersModule } from './teachers/teachers.module';
import { CoursesModule } from './courses/courses.module';
import { EnrollmentsModule } from './enrollments/enrollments.module';
import { ReviewsModule } from './reviews/reviews.module';
import { CategoriesModule } from './categories/categories.module';
import { SeedModule } from './seed/seed.module';

const entities = [Student, Teacher, Course, Category, Lesson, Enrollment, Review];

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    // forRootAsync — .env yuklanganidan keyin baza ulanadi
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService): TypeOrmModuleOptions => {
        const dbType = config.get<string>('DB_TYPE');

        // Demo rejimi: SQLite (server kerak emas)
        if (dbType === 'sqlite') {
          return {
            type: 'sqlite',
            database: 'demo.sqlite',
            entities,
            synchronize: true,
            logging: false,
          };
        }

        // Production rejimi: PostgreSQL
        return {
          type: 'postgres',
          host: config.get('DB_HOST') || 'localhost',
          port: parseInt(config.get('DB_PORT') || '5432', 10),
          username: config.get('DB_USERNAME') || 'postgres',
          password: config.get('DB_PASSWORD') || 'your_password',
          database: config.get('DB_NAME') || 'online_courses',
          entities,
          synchronize: false,
          logging: true,
        };
      },
    }),

    StudentsModule,
    TeachersModule,
    CoursesModule,
    EnrollmentsModule,
    ReviewsModule,
    CategoriesModule,
    SeedModule,
  ],
})
export class AppModule {}
