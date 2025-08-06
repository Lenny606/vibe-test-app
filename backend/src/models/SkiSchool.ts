import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
  ManyToOne
} from 'typeorm';
import { Reservation } from './Reservation';
import { Instructor } from './Instructor';

export enum LessonType {
  PRIVATE = 'private',
  GROUP = 'group',
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced'
}

export enum LessonDuration {
  ONE_HOUR = '1_hour',
  TWO_HOURS = '2_hours',
  HALF_DAY = 'half_day',
  FULL_DAY = 'full_day'
}

@Entity('ski_schools')
export class SkiSchool {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: LessonType
  })
  lessonType: LessonType;

  @Column({
    type: 'enum',
    enum: LessonDuration
  })
  lessonDuration: LessonDuration;

  @Column({ type: 'int' })
  numberOfStudents: number;

  @Column({ type: 'int', nullable: true })
  studentAge: number;

  @Column({ type: 'text', nullable: true })
  skillLevel: string;

  @Column({ type: 'text', nullable: true })
  specialRequirements: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  lessonPrice: number;

  @ManyToOne(() => Instructor, { nullable: true })
  @JoinColumn({ name: 'instructorId' })
  instructor: Instructor;

  @Column({ nullable: true })
  instructorId: string;

  @OneToOne(() => Reservation, reservation => reservation.skiSchool)
  @JoinColumn({ name: 'reservationId' })
  reservation: Reservation;

  @Column()
  reservationId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
} 