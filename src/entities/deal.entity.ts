import { Column, Entity, ManyToOne, OneToMany, ManyToMany, JoinTable } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Company } from './company.entity';
import { Note } from './note.entity';
import { Tag } from './tag.entity';

export enum DealStage {
  NEW = 'NEW',
  SCREENING = 'SCREENING',
  DILIGENCE = 'DILIGENCE',
  DECIDED = 'DECIDED',
}

export enum DealDecision {
  UNSET = 'UNSET',
  INVEST = 'INVEST',
  PASS = 'PASS',
}

@Entity()
export class Deal extends BaseEntity {
  @Column()
  title: string;

  @ManyToOne(() => Company, c => c.deals, { eager: true, cascade: true })
  company: Company;

  @Column({ type: 'enum', enum: DealStage, default: DealStage.NEW })
  stage: DealStage;

  @Column({ type: 'enum', enum: DealDecision, default: DealDecision.UNSET })
  decision: DealDecision;

  @Column({ type: 'timestamptz', nullable: true })
  decisionAt?: Date;

  @OneToMany(() => Note, n => n.deal, { cascade: true })
  notes: Note[];

  @ManyToMany(() => Tag, t => t.deals, { cascade: true })
  @JoinTable()
  tags: Tag[];

  @Column({ nullable: true })
  owner?: string; // simple owner string for MVP
}
