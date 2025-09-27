import { Controller, Get, Post, Body, Param, Patch, Delete, Query, Res } from '@nestjs/common';
import { Response } from 'express';
import { DealsService } from './deals.service';
import { CreateDealDto, UpdateDealDto, TransitionStageDto, DecideDto } from './dto/deal.dto';
import { DealStage } from '../../entities/deal.entity';
import { stringify } from 'csv-stringify';

@Controller('deals')
export class DealsController {
  constructor(private readonly deals: DealsService) {}

  @Post()
  create(@Body() dto: CreateDealDto) {
    return this.deals.create(dto);
  }

  @Get()
  list(@Query('stage') stage?: DealStage) {
    return this.deals.findAll(stage);
  }

  @Get(':id')
  get(@Param('id') id: string) {
    return this.deals.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateDealDto) {
    return this.deals.update(id, dto);
  }

  @Post(':id/transition')
  transition(@Param('id') id: string, @Body() dto: TransitionStageDto) {
    return this.deals.transition(id, dto);
  }

  @Post(':id/decide')
  decide(@Param('id') id: string, @Body() dto: DecideDto) {
    return this.deals.decide(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deals.remove(id);
  }

  @Get('export/csv')
  async exportCsv(@Res() res: Response) {
    const rows = await this.deals.listForExport();
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="deals.csv"');
    const csv = stringify(rows, { header: true });
    csv.pipe(res);
  }
}
