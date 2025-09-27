import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotesController } from './notes.controller';
import { NotesService } from './notes.service';
import { Note } from '../../entities/note.entity';
import { Deal } from '../../entities/deal.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Note, Deal])],
  controllers: [NotesController],
  providers: [NotesService],
  exports: [NotesService],
})
export class NotesModule {}
