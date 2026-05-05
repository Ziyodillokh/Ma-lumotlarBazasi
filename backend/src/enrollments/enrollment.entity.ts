import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';
import { Student } from '../students/student.entity';
import { Course } from '../courses/course.entity';

@Entity('enrollments')
@Unique(['student_id', 'course_id'])
export class Enrollment {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Student, (student) => student.enrollments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'student_id' })
  student: Student;

  @Column({ name: 'student_id' })
  student_id: number;

  @ManyToOne(() => Course, (course) => course.enrollments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'course_id' })
  course: Course;

  @Column({ name: 'course_id' })
  course_id: number;

  @CreateDateColumn({ name: 'royxat_sanasi' })
  royxat_sanasi: Date;

  @Column({ type: 'varchar', length: 20, default: 'active' })
  holati: string;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  tugallash_foizi: number;
}
