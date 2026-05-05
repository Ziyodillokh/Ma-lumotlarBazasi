import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';
import { Course } from '../courses/course.entity';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100, unique: true })
  nomi: string;

  @Column({ type: 'text', nullable: true })
  tavsifi: string;

  @OneToMany(() => Course, (course) => course.category)
  courses: Course[];
}
