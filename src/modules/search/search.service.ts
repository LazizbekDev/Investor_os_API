// search.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Deal } from '../../entities/deal.entity';
import { Company } from '../../entities/company.entity';
import { Person } from '../../entities/person.entity';
import { Task } from '../../entities/task.entity';

@Injectable()
export class SearchService {
  constructor(
    @InjectRepository(Deal) private deals: Repository<Deal>,
    @InjectRepository(Company) private companies: Repository<Company>,
    @InjectRepository(Person) private people: Repository<Person>,
    @InjectRepository(Task) private tasks: Repository<Task>,
  ) {}

  async quick(q: string) {
    const like = ILike(`%${q}%`);
    const [deals, companies, people, tasks] = await Promise.all([
      this.deals.find({ where: [{ title: like }, { owner: like }] }),
      this.companies.find({ where: [{ name: like }, { sector: like }] }),
      this.people.find({ where: [{ fullName: like }, { title: like }] }),
      this.tasks.find({ where: [{ title: like }] }),
    ]);
    return { deals, companies, people, tasks };
  }
}
