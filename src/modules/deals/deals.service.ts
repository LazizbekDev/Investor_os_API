import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Deal, DealDecision, DealStage } from '../../entities/deal.entity';
import { Company } from '../../entities/company.entity';
import { CreateDealDto, UpdateDealDto, TransitionStageDto, DecideDto } from './dto/deal.dto';

@Injectable()
export class DealsService {
  constructor(
    @InjectRepository(Deal) private deals: Repository<Deal>,
    @InjectRepository(Company) private companies: Repository<Company>,
  ) {}

  async create(dto: CreateDealDto) {
    const company = await this.companies.findOne({ where: { name: ILike(dto.companyName) } })
      ?? this.companies.create({ name: dto.companyName });
    const deal = this.deals.create({ title: dto.title, company, owner: dto.owner });
    return this.deals.save(deal);
  }

  findAll(stage?: DealStage) {
    if (stage) return this.deals.find({ where: { stage }, order: { updatedAt: 'DESC' } });
    return this.deals.find({ order: { updatedAt: 'DESC' } });
  }

  async findOne(id: string) {
    const d = await this.deals.findOne({ where: { id }, relations: { notes: true } });
    if (!d) throw new NotFoundException('Deal not found');
    return d;
  }

  async update(id: string, dto: UpdateDealDto) {
    const d = await this.findOne(id);
    Object.assign(d, dto);
    if (dto.decision && dto.decision !== DealDecision.UNSET) {
      d.stage = DealStage.DECIDED;
      d.decisionAt = new Date();
    }
    return this.deals.save(d);
  }

  async transition(id: string, dto: TransitionStageDto) {
    const d = await this.findOne(id);
    d.stage = dto.to;
    return this.deals.save(d);
  }

  async decide(id: string, dto: DecideDto) {
    const d = await this.findOne(id);
    d.decision = dto.decision;
    d.stage = DealStage.DECIDED;
    d.decisionAt = new Date();
    return this.deals.save(d);
  }

  async remove(id: string) {
    const d = await this.findOne(id);
    await this.deals.remove(d);
    return { ok: true };
  }

  // Simple list for CSV
  async listForExport() {
    const all = await this.deals.find();
    return all.map(d => ({
      id: d.id,
      title: d.title,
      company: d.company?.name ?? '',
      stage: d.stage,
      decision: d.decision,
      owner: d.owner ?? '',
      updatedAt: d.updatedAt.toISOString(),
    }));
  }
}
