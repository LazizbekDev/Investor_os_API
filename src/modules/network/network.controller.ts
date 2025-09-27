import { Controller, Get, Post, Body } from '@nestjs/common';
import { NetworkService } from './network.service';
import { CreatePersonDto } from './dto/person.dto';
import { ConnectPeopleDto } from './dto/connect.dto';

@Controller('network')
export class NetworkController {
  constructor(private readonly svc: NetworkService) {}

  @Get('graph')
  graph() {
    return this.svc.graph();
  }

  @Post('person')
  createPerson(@Body() dto: CreatePersonDto) {
    return this.svc.createPerson(dto);
  }

  @Post('connect')
  connect(@Body() dto: ConnectPeopleDto) {
    return this.svc.connect(dto);
  }
}
