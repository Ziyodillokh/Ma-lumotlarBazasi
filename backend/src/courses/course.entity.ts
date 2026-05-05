import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Teacher } from '../teachers/teacher.entity';
import { Category } from '../categories/category.entity';
import { Lesson } from '../lessons/lesson.entity';
import { Enrollment } from '../enrollments/enrollment.entity';
import { Review } from '../reviews/review.entity';

@Entity('courses')
export class Course {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 150 })
  nomi: string;

  @Column({ type: 'text', nullable: true })
  tavsifi: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  narxi: number;

  @ManyToOne(() => Teacher, (teacher) => teacher.courses, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'teacher_id' })
  teacher: Teacher;

  @Column({ name: 'teacher_id', nullable: true })
  teacher_id: number;

  @ManyToOne(() => Category, (category) => category.courses, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'category_id' })
  category: Category;

  @Column({ name: 'category_id', nullable: true })
  category_id: number;

  @CreateDateColumn({ name: 'yaratilgan_sana' })
  yaratilgan_sana: Date;

  @Column({ type: 'varchar', length: 20, default: 'boshlangich' })
  daraja: string;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0 })
  ortacha_baho: number;

  @OneToMany(() => Lesson, (lesson) => lesson.course)
  lessons: Lesson[];

  @OneToMany(() => Enrollment, (enrollment) => enrollment.course)
  enrollments: Enrollment[];

  @OneToMany(() => Review, (review) => review.course)
  reviews: Review[];
}
