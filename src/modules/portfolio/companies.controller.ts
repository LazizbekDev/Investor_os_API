import { Controller, Get, Post, Patch, Delete, Param, Body, Query, Res } from '@nestjs/common';
import { CompaniesService } from './companies.service';
import { CreateCompanyDto, UpdateCompanyDto } from './dto/company.dto';
import { Response } from 'express';
import { stringify } from 'csv-stringify';

@Controller('portfolio/companies')
export class CompaniesController {
  constructor(private readonly svc: CompaniesService) {}

  @Post() create(@Body() dto: CreateCompanyDto) { return this.svc.create(dto); }
  @Get() list(@Query('q') q?: string) { return this.svc.list(q); }
  @Get(':id') get(@Param('id') id: string) { return this.svc.get(id); }
  @Patch(':id') update(@Param('id') id: string, @Body() dto: UpdateCompanyDto) { return this.svc.update(id, dto); }
  @Delete(':id') remove(@Param('id') id: string) { return this.svc.remove(id); }

  @Get('export/csv/all')
  async exportCsv(@Res() res: Response) {
    const rows = await this.svc.listForExport();
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="portfolio.csv"');
    stringify(rows, { header: true }).pipe(res);
  }
}
