import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn
} from 'typeorm';

export enum EquipmentType {
  SKIS = 'skis',
  BOOTS = 'boots',
  POLES = 'poles',
  HELMET = 'helmet',
  GOGGLES = 'goggles',
  JACKET = 'jacket',
  PANTS = 'pants'
}

export enum EquipmentStatus {
  AVAILABLE = 'available',
  RENTED = 'rented',
  MAINTENANCE = 'maintenance',
  RETIRED = 'retired'
}

@Entity('equipment')
export class Equipment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  name: string;

  @Column({
    type: 'enum',
    enum: EquipmentType
  })
  type: EquipmentType;

  @Column({ length: 100 })
  brand: string;

  @Column({ length: 50 })
  model: string;

  @Column({ length: 20, nullable: true })
  size: string;

  @Column({
    type: 'enum',
    enum: EquipmentStatus,
    default: EquipmentStatus.AVAILABLE
  })
  status: EquipmentStatus;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  dailyRate: number;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'json', nullable: true })
  specifications: Record<string, any>;

  @Column({ type: 'date', nullable: true })
  lastMaintenance: Date;

  @Column({ type: 'date', nullable: true })
  nextMaintenance: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
} 