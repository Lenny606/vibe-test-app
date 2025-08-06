import { DataSource } from 'typeorm';
import { User } from '../models/User';
import { Reservation } from '../models/Reservation';
import { SkiRental } from '../models/SkiRental';
import { SkiSchool } from '../models/SkiSchool';
import { Equipment } from '../models/Equipment';
import { Instructor } from '../models/Instructor';

export const databaseConfig = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  username: process.env.DB_USER || 'ski_user',
  password: process.env.DB_PASSWORD || 'ski_password',
  database: process.env.DB_NAME || 'ski_reservation',
  synchronize: process.env.NODE_ENV === 'development',
  logging: process.env.NODE_ENV === 'development',
  entities: [User, Reservation, SkiRental, SkiSchool, Equipment, Instructor],
  migrations: ['src/migrations/*.ts'],
  subscribers: ['src/subscribers/*.ts'],
  charset: 'utf8mb4',
  timezone: 'Z',
  extra: {
    connectionLimit: 10,
    acquireTimeout: 60000,
    timeout: 60000,
    reconnect: true
  }
});

export default databaseConfig; 