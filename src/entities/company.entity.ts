import { Column, Entity, OneToMany, ManyToMany, JoinTable } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Deal } from './deal.entity';
import { Person } from './person.entity';
import { Tag } from './tag.entity';

@Entity()
export class Company extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column({ nullable: true })
  website?: string;

  @Column({ nullable: true })
  sector?: string;

  @Column({ type: 'numeric', nullable: true })
  investedAmount?: string; // use numeric for currency

  @OneToMany(() => Deal, d => d.company)
  deals: Deal[];

  @ManyToMany(() => Person, p => p.companies, { cascade: true })
  @JoinTable()
  people: Person[];

  @ManyToMany(() => Tag, t => t.companies, { cascade: true })
  @JoinTable()
  tags: Tag[];
}
