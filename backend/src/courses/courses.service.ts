import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from './course.entity';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private coursesRepository: Repository<Course>,
  ) {}

  // Barcha kurslarni o'qituvchi va kategoriya bilan olish
  async findAll(): Promise<Course[]> {
    return this.coursesRepository.find({
      relations: ['teacher', 'category'],
      order: { id: 'ASC' },
    });
  }

  // Bitta kurs (darslar va izohlar bilan)
  async findOne(id: number): Promise<Course> {
    const course = await this.coursesRepository.findOne({
      where: { id },
      relations: ['teacher', 'category', 'lessons', 'reviews', 'reviews.student'],
    });
    if (!course) {
      throw new NotFoundException(`Kurs ID=${id} topilmadi`);
    }
    return course;
  }

  // Yangi kurs yaratish
  async create(dto: CreateCourseDto): Promise<Course> {
    const course = this.coursesRepository.create(dto);
    return this.coursesRepository.save(course);
  }

  // Kursni yangilash
  async update(id: number, dto: UpdateCourseDto): Promise<Course> {
    const course = await this.coursesRepository.preload({ id, ...dto });
    if (!course) {
      throw new NotFoundException(`Kurs ID=${id} topilmadi`);
    }
    return this.coursesRepository.save(course);
  }

  // Kursni o'chirish
  async remove(id: number): Promise<void> {
    const result = await this.coursesRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Kurs ID=${id} topilmadi`);
    }
  }
}
