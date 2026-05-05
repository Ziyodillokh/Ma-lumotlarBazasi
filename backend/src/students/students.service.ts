import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './student.entity';
import { CreateStudentDto } from './dto/create-student.dto';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private studentsRepository: Repository<Student>,
  ) {}

  // Barcha talabalarni olish
  async findAll(): Promise<Student[]> {
    return this.studentsRepository.find({
      order: { id: 'ASC' },
    });
  }

  // Bitta talabani olish (kurslari bilan)
  async findOne(id: number): Promise<Student> {
    const student = await this.studentsRepository.findOne({
      where: { id },
      relations: ['enrollments', 'enrollments.course'],
    });
    if (!student) {
      throw new NotFoundException(`Talaba ID=${id} topilmadi`);
    }
    return student;
  }

  // Yangi talaba qo'shish
  async create(dto: CreateStudentDto): Promise<Student> {
    const student = this.studentsRepository.create(dto);
    return this.studentsRepository.save(student);
  }

  // Talabani o'chirish
  async remove(id: number): Promise<void> {
    const result = await this.studentsRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Talaba ID=${id} topilmadi`);
    }
  }
}
