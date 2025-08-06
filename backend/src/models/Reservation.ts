import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToOne
} from 'typeorm';
import { User } from './User';
import { SkiRental } from './SkiRental';
import { SkiSchool } from './SkiSchool';

export enum ReservationStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed'
}

export enum ReservationType {
  SKI_RENTAL = 'ski_rental',
  SKI_SCHOOL = 'ski_school'
}

@Entity('reservations')
export class Reservation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: ReservationType
  })
  type: ReservationType;

  @Column({
    type: 'enum',
    enum: ReservationStatus,
    default: ReservationStatus.PENDING
  })
  status: ReservationStatus;

  @Column({ type: 'date' })
  reservationDate: Date;

  @Column({ type: 'time' })
  startTime: string;

  @Column({ type: 'time' })
  endTime: string;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  totalPrice: number;

  @Column({ default: false })
  isPaid: boolean;

  @Column({ nullable: true })
  paidAt: Date;

  @Column({ nullable: true })
  confirmedAt: Date;

  @Column({ nullable: true })
  confirmedBy: string;

  @ManyToOne(() => User, user => user.reservations)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @OneToOne(() => SkiRental, skiRental => skiRental.reservation, { nullable: true })
  skiRental: SkiRental;

  @OneToOne(() => SkiSchool, skiSchool => skiSchool.reservation, { nullable: true })
  skiSchool: SkiSchool;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  get isConfirmed(): boolean {
    return this.status === ReservationStatus.CONFIRMED;
  }

  get isPending(): boolean {
    return this.status === ReservationStatus.PENDING;
  }

  get isCancelled(): boolean {
    return this.status === ReservationStatus.CANCELLED;
  }

  get isCompleted(): boolean {
    return this.status === ReservationStatus.COMPLETED;
  }
} 