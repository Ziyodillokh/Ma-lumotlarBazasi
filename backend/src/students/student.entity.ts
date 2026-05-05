import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { Enrollment } from '../enrollments/enrollment.entity';
import { Review } from '../reviews/review.entity';

@Entity('students')
export class Student {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50 })
  ism: string;

  @Column({ type: 'varchar', length: 50 })
  familiya: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255 })
  parol: string;

  @Column({ type: 'date', nullable: true })
  tugilgan_sana: Date;

  @CreateDateColumn({ name: 'royxatdan_otgan_sana' })
  royxatdan_otgan_sana: Date;

  @OneToMany(() => Enrollment, (enrollment) => enrollment.student)
  enrollments: Enrollment[];

  @OneToMany(() => Review, (review) => review.student)
  reviews: Review[];
}
