import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Note } from '../../entities/note.entity';
import { Deal } from '../../entities/deal.entity';
import { CreateNoteDto } from './dto/note.dto';

@Injectable()
export class NotesService {
  constructor(
    @InjectRepository(Note) private notes: Repository<Note>,
    @InjectRepository(Deal) private deals: Repository<Deal>,
  ) {}

  async add(dto: CreateNoteDto) {
    const deal = await this.deals.findOne({ where: { id: dto.dealId } });
    if (!deal) throw new NotFoundException('Deal not found');
    const note = this.notes.create({ content: dto.content, sourceUrl: dto.sourceUrl, author: dto.author, deal });
    return this.notes.save(note);
  }

  byDeal(dealId: string) {
    return this.notes.find({ where: { deal: { id: dealId } }, order: { createdAt: 'DESC' } });
  }
}
