import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
  ManyToMany,
  JoinTable
} from 'typeorm';
import { Reservation } from './Reservation';
import { Equipment } from './Equipment';

export enum RentalDuration {
  HALF_DAY = 'half_day',
  FULL_DAY = 'full_day',
  MULTI_DAY = 'multi_day'
}

@Entity('ski_rentals')
export class SkiRental {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: RentalDuration
  })
  duration: RentalDuration;

  @Column({ type: 'int', default: 1 })
  numberOfDays: number;

  @Column({ type: 'int' })
  numberOfPeople: number;

  @Column({ type: 'json', nullable: true })
  equipmentPreferences: {
    skiType?: string;
    bootSize?: string;
    helmetSize?: string;
    poleHeight?: string;
  };

  @Column({ type: 'text', nullable: true })
  specialRequirements: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  equipmentPrice: number;

  @OneToOne(() => Reservation, reservation => reservation.skiRental)
  @JoinColumn({ name: 'reservationId' })
  reservation: Reservation;

  @Column()
  reservationId: string;

  @ManyToMany(() => Equipment)
  @JoinTable({
    name: 'ski_rental_equipment',
    joinColumn: {
      name: 'skiRentalId',
      referencedColumnName: 'id'
    },
    inverseJoinColumn: {
      name: 'equipmentId',
      referencedColumnName: 'id'
    }
  })
  equipment: Equipment[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
} 