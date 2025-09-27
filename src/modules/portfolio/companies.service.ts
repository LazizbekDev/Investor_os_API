import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Company } from '../../entities/company.entity';
import { CreateCompanyDto, UpdateCompanyDto } from './dto/company.dto';

@Injectable()
export class CompaniesService {
  constructor(@InjectRepository(Company) private companies: Repository<Company>) {}

  create(dto: CreateCompanyDto) { return this.companies.save(this.companies.create(dto)); }

  list(q?: string) {
    return this.companies.find({
      where: q ? [{ name: ILike(`%${q}%`) }, { sector: ILike(`%${q}%`) }] : undefined,
      order: { updatedAt: 'DESC' },
      relations: { people: true },
    });
  }

  async get(id: string) {
    const c = await this.companies.findOne({ where: { id }, relations: { people: true, deals: true } });
    if (!c) throw new NotFoundException('Company not found');
    return c;
  }

  async update(id: string, dto: UpdateCompanyDto) {
    const c = await this.get(id);
    Object.assign(c, dto);
    return this.companies.save(c);
    }

  async remove(id: string) {
    const c = await this.get(id);
    await this.companies.remove(c);
    return { ok: true };
  }

  async listForExport() {
    const all = await this.companies.find();
    return all.map(c => ({
      id: c.id,
      name: c.name,
      website: c.website ?? '',
      sector: c.sector ?? '',
      investedAmount: c.investedAmount ?? '',
      updatedAt: c.updatedAt.toISOString(),
    }));
  }
}
