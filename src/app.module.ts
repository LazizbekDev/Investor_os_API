import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import typeormConfig from './config/typeorm.config';

import { BriefModule } from './modules/brief/brief.module';
import { DealsModule } from './modules/deals/deals.module';
import { NotesModule } from './modules/notes/notes.module';
import { PortfolioModule } from './modules/portfolio/portfolio.module';
import { NetworkModule } from './modules/network/network.module';
import { SearchModule } from './modules/search/search.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync(typeormConfig),
    BriefModule,
    DealsModule,
    NotesModule,
    PortfolioModule,
    NetworkModule,
    SearchModule,
  ],
})
export class AppModule {}
