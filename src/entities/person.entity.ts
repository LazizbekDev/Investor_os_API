import { Column, Entity, ManyToMany, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Company } from './company.entity';
import { Connection } from './connection.entity';

@Entity()
export class Person extends BaseEntity {
  @Column()
  fullName: string;

  @Column({ nullable: true })
  title?: string;

  @Column({ nullable: true })
  email?: string;

  @Column({ nullable: true })
  linkedin?: string;

  @ManyToMany(() => Company, c => c.people)
  companies: Company[];

  @OneToMany(() => Connection, c => c.source)
  outgoing: Connection[];

  @OneToMany(() => Connection, c => c.target)
  incoming: Connection[];
}
