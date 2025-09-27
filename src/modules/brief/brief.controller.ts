import { Controller, Get } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThan, LessThan } from 'typeorm';
import { Task } from '../../entities/task.entity';

@Controller('brief')
export class BriefController {
  constructor(@InjectRepository(Task) private tasks: Repository<Task>) {}

  @Get()
  async getBrief() {
    const now = new Date();
    const top3 = await this.tasks.find({
      where: { done: false },
      order: { priority: 'DESC', dueAt: 'ASC', updatedAt: 'DESC' },
      take: 3,
    });

    const alerts = await this.tasks.find({
      where: { done: false, dueAt: LessThan(now) },
      order: { dueAt: 'ASC' },
      take: 10,
    });

    return { tasks: top3, alerts };
  }
}
