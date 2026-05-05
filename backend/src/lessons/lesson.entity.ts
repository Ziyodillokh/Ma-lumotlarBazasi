import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Course } from '../courses/course.entity';

@Entity('lessons')
export class Lesson {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Course, (course) => course.lessons, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'course_id' })
  course: Course;

  @Column({ name: 'course_id' })
  course_id: number;

  @Column({ type: 'varchar', length: 150 })
  sarlavha: string;

  @Column({ type: 'integer', nullable: true })
  davomiyligi: number;

  @Column({ type: 'integer', nullable: true })
  tartib_raqami: number;
}
