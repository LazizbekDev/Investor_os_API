import { TypeOrmModuleAsyncOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { DataSourceOptions } from 'typeorm';

const typeormConfig: TypeOrmModuleAsyncOptions = {
  inject: [ConfigService],
  useFactory: (cfg: ConfigService) => {
    const url = cfg.get<string>('DATABASE_URL');
    if (url) {
      return {
        type: 'postgres',
        url,
        autoLoadEntities: true,
        synchronize: true,
        logging: ['error'],
        ssl: {
          rejectUnauthorized: false, // Render Postgres uchun kerak
        },
      } as DataSourceOptions;
    }

    return {
      type: 'postgres',
      host: cfg.get('DB_HOST'),
      port: +cfg.get('DB_PORT'),
      username: cfg.get('DB_USER'),
      password: cfg.get('DB_PASS'),
      database: cfg.get('DB_NAME'),
      autoLoadEntities: true,
      synchronize: true,
      logging: ['error'],
    } as DataSourceOptions;
  },
};

export default typeormConfig;
