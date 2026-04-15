// src/appointments/appointment.entity.ts
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export enum AppointmentStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PAID = 'paid',
}

@Entity()
export class Appointment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  date: string; // 'YYYY-MM-DD'

  @Column()
  time: string; // 'HH:mm'

  @Column({
    type: 'text',
    default: AppointmentStatus.PENDING,
  })
  status: AppointmentStatus;

  @Column()
  customerId: number;

  @Column()
  businessId: number;

  @Column()
  serviceName: string;
}