import { Column, Entity } from 'typeorm';
import { BaseEntity } from './base.entity';

export enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}

@Entity()
export class Task extends BaseEntity {
  @Column()
  title: string;

  @Column({ type: 'timestamptz', nullable: true })
  dueAt?: Date;

  @Column({ default: false })
  done: boolean;

  @Column({ type: 'enum', enum: TaskPriority, default: TaskPriority.MEDIUM })
  priority: TaskPriority;

  @Column({ nullable: true })
  relatedDealId?: string; // link by id for simplicity
}
