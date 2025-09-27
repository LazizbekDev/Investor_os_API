import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Person } from '../../entities/person.entity';
import { Connection } from '../../entities/connection.entity';
import { CreatePersonDto } from './dto/person.dto';
import { ConnectPeopleDto } from './dto/connect.dto';

@Injectable()
export class NetworkService {
  constructor(
    @InjectRepository(Person) private readonly people: Repository<Person>,
    @InjectRepository(Connection) private readonly connections: Repository<Connection>,
  ) {}

  createPerson(dto: CreatePersonDto) {
    return this.people.save(this.people.create(dto));
  }

  async connect(dto: ConnectPeopleDto) {
    const [source, target] = await Promise.all([
      this.people.findOneByOrFail({ id: dto.sourceId }),
      this.people.findOneByOrFail({ id: dto.targetId }),
    ]);
    const edge = this.connections.create({ source, target, label: dto.label });
    return this.connections.save(edge);
  }

  async graph() {
    const nodes = await this.people.find();
    const edges = await this.connections.find();
    return {
      nodes: nodes.map(n => ({ id: n.id, label: n.fullName, title: n.title })),
      edges: edges.map(e => ({ id: e.id, source: e.source.id, target: e.target.id, label: e.label })),
    };
  }
}
