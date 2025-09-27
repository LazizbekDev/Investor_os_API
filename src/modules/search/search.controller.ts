// search.controller.ts
import { Controller, Get, Query } from '@nestjs/common';
import { SearchService } from './search.service';

@Controller('search')
export class SearchController {
  constructor(private readonly svc: SearchService) {}
  @Get() find(@Query('q') q: string) { return this.svc.quick(q ?? ''); }
}
