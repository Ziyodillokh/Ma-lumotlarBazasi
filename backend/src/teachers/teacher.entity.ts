import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';
import { Course } from '../courses/course.entity';

@Entity('teachers')
export class Teacher {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50 })
  ism: string;

  @Column({ type: 'varchar', length: 50 })
  familiya: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  mutaxassislik: string;

  @Column({ type: 'integer', default: 0 })
  tajriba_yillari: number;

  @Column({ type: 'text', nullable: true })
  bio: string;

  @OneToMany(() => Course, (course) => course.teacher)
  courses: Course[];
}
