import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Deal } from './deal.entity';

@Entity()
export class Note extends BaseEntity {
  @ManyToOne(() => Deal, d => d.notes, { onDelete: 'CASCADE' })
  deal: Deal;

  @Column({ type: 'text' })
  content: string;

  @Column({ nullable: true })
  sourceUrl?: string;

  @Column({ nullable: true })
  author?: string;
}
