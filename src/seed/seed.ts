import 'reflect-metadata';
import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { Company } from '../entities/company.entity';
import { Deal, DealStage } from '../entities/deal.entity';
import { Task, TaskPriority } from '../entities/task.entity';
import { Person } from '../entities/person.entity';
import { Connection } from '../entities/connection.entity';

dotenv.config();

const ds = new DataSource(
  process.env.DATABASE_URL
    ? {
        type: 'postgres',
        url: process.env.DATABASE_URL,
        entities: [Company, Deal, Task, Person, Connection],
        synchronize: true,
        logging: false,
        ssl: { rejectUnauthorized: false },
      }
    : {
        type: 'postgres',
        host: process.env.DB_HOST,
        port: +(process.env.DB_PORT || 5432),
        username: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME,
        entities: [Company, Deal, Task, Person, Connection],
        synchronize: true,
        logging: false,
      }
);

async function run() {
  await ds.initialize();

  const c1 = await ds.getRepository(Company).save({ name: 'Acme Robotics', sector: 'Robotics' });
  const c2 = await ds.getRepository(Company).save({ name: 'Nova Health', sector: 'HealthTech' });

  await ds.getRepository(Deal).save([
    { title: 'Acme Seed', company: c1, stage: DealStage.SCREENING, owner: 'Alice' },
    { title: 'Nova A', company: c2, stage: DealStage.DILIGENCE, owner: 'Bob' },
  ]);

  await ds.getRepository(Task).save([
    { title: 'Call Acme founder', priority: TaskPriority.HIGH, dueAt: new Date(Date.now() + 86400000) },
    { title: 'Review Nova data room', priority: TaskPriority.MEDIUM, dueAt: new Date(Date.now() - 86400000) },
  ]);

  const alice = await ds.getRepository(Person).save({ fullName: 'Alice Investor', title: 'Partner' });
  const bob   = await ds.getRepository(Person).save({ fullName: 'Bob Analyst', title: 'Analyst' });
  await ds.getRepository(Connection).save({ source: alice, target: bob, label: 'manages' });

  console.log('Seeded.');
  await ds.destroy();
}

run().catch(e => { console.error(e); process.exit(1); });
