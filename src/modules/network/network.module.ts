import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Person } from '../../entities/person.entity';
import { Connection } from '../../entities/connection.entity';
import { NetworkService } from './network.service';
import { NetworkController } from './network.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Person, Connection])],
  providers: [NetworkService],
  controllers: [NetworkController],
  exports: [NetworkService],
})
export class NetworkModule {}
