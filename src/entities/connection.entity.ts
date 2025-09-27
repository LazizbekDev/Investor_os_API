import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Person } from './person.entity';

@Entity()
export class Connection extends BaseEntity {
  @ManyToOne(() => Person, p => p.outgoing, { eager: true })
  source: Person;

  @ManyToOne(() => Person, p => p.incoming, { eager: true })
  target: Person;

  @Column({ nullable: true })
  label?: string; // e.g., "introduced by", "investor at", etc.
}
