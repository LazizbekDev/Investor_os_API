import { Controller, Post, Body, Get, Param, Res } from '@nestjs/common';
import { Response } from 'express';
import { NotesService } from './notes.service';
import { CreateNoteDto } from './dto/note.dto';
import PDFDocument = require('pdfkit');

@Controller('notes')
export class NotesController {
  constructor(private readonly notes: NotesService) {}

  @Post()
  create(@Body() dto: CreateNoteDto) {
    return this.notes.add(dto);
  }

  @Get('deal/:dealId')
  list(@Param('dealId') dealId: string) {
    return this.notes.byDeal(dealId);
  }

  // One-click memo export as PDF
  @Get('deal/:dealId/export/pdf')
  async exportMemo(@Param('dealId') dealId: string, @Res() res: Response) {
    const items = await this.notes.byDeal(dealId);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="deal-${dealId}-memo.pdf"`);

    const doc = new PDFDocument({ margin: 40 });
    doc.pipe(res);

    doc.fontSize(18).text('InvestorOS – Diligence Memo', { underline: true });
    doc.moveDown().fontSize(12);
    doc.text(`Deal ID: ${dealId}`);
    doc.text(`Generated at: ${new Date().toISOString()}`);
    doc.moveDown();

    items.forEach((n, i) => {
      doc.fontSize(14).text(`Note #${items.length - i}`, { continued: false });
      doc.fontSize(11).text(n.content);
      if (n.sourceUrl) doc.fillColor('blue').text(n.sourceUrl).fillColor('black');
      if (n.author) doc.text(`Author: ${n.author}`);
      doc.moveDown();
    });

    doc.end();
  }
}
