import { Column, Entity, ManyToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Deal } from './deal.entity';
import { Company } from './company.entity';

@Entity()
export class Tag extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @ManyToMany(() => Deal, d => d.tags)
  deals: Deal[];

  @ManyToMany(() => Company, c => c.tags)
  companies: Company[];
}
