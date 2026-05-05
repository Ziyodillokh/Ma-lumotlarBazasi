import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Teacher } from './teacher.entity';
import { CreateTeacherDto } from './dto/create-teacher.dto';

@Injectable()
export class TeachersService {
  constructor(
    @InjectRepository(Teacher)
    private teachersRepository: Repository<Teacher>,
  ) {}

  // Barcha o'qituvchilarni olish
  async findAll(): Promise<Teacher[]> {
    return this.teachersRepository.find({ order: { id: 'ASC' } });
  }

  // Bitta o'qituvchini olish (kurslari bilan)
  async findOne(id: number): Promise<Teacher> {
    const teacher = await this.teachersRepository.findOne({
      where: { id },
      relations: ['courses'],
    });
    if (!teacher) {
      throw new NotFoundException(`O'qituvchi ID=${id} topilmadi`);
    }
    return teacher;
  }

  // Yangi o'qituvchi qo'shish
  async create(dto: CreateTeacherDto): Promise<Teacher> {
    const teacher = this.teachersRepository.create(dto);
    return this.teachersRepository.save(teacher);
  }

  // O'qituvchini o'chirish
  async remove(id: number): Promise<void> {
    const result = await this.teachersRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`O'qituvchi ID=${id} topilmadi`);
    }
  }
}
