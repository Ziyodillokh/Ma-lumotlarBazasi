import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Enrollment } from './enrollment.entity';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { UpdateEnrollmentDto } from './dto/update-enrollment.dto';

@Injectable()
export class EnrollmentsService {
  constructor(
    @InjectRepository(Enrollment)
    private enrollmentsRepository: Repository<Enrollment>,
  ) {}

  // Barcha ro'yxatdan o'tishlar (talaba va kurs bilan)
  async findAll(): Promise<Enrollment[]> {
    return this.enrollmentsRepository.find({
      relations: ['student', 'course'],
      order: { id: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Enrollment> {
    const enrollment = await this.enrollmentsRepository.findOne({
      where: { id },
      relations: ['student', 'course'],
    });
    if (!enrollment) {
      throw new NotFoundException(`Ro'yxat ID=${id} topilmadi`);
    }
    return enrollment;
  }

  // Yangi ro'yxatdan o'tish (kursga yozilish)
  async create(dto: CreateEnrollmentDto): Promise<Enrollment> {
    const exists = await this.enrollmentsRepository.findOne({
      where: { student_id: dto.student_id, course_id: dto.course_id },
    });
    if (exists) {
      throw new ConflictException('Talaba bu kursga allaqachon yozilgan');
    }
    const enrollment = this.enrollmentsRepository.create(dto);
    return this.enrollmentsRepository.save(enrollment);
  }

  // Tugallash foizini yangilash
  async update(id: number, dto: UpdateEnrollmentDto): Promise<Enrollment> {
    const enrollment = await this.enrollmentsRepository.preload({ id, ...dto });
    if (!enrollment) {
      throw new NotFoundException(`Ro'yxat ID=${id} topilmadi`);
    }
    // Agar foiz 100% bo'lsa, holatini "completed" ga o'tkazish
    if (dto.tugallash_foizi !== undefined && dto.tugallash_foizi >= 100) {
      enrollment.holati = 'completed';
    }
    return this.enrollmentsRepository.save(enrollment);
  }

  // Kursdan chiqish (o'chirish)
  async remove(id: number): Promise<void> {
    const result = await this.enrollmentsRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Ro'yxat ID=${id} topilmadi`);
    }
  }
}
