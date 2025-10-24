import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { resolve } from 'path';

// Cargar .env según NODE_ENV (por defecto development)
const envFile =
  process.env.NODE_ENV === 'production'
    ? '.env.production'
    : '.env.development';
dotenv.config({ path: resolve(process.cwd(), envFile) });

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || process.env.HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '12345',
  database: process.env.DB_NAME || 'backend_md',
  synchronize: false,
  logging: false,
  entities: ['src/modules/**/entities/*.ts'],
  migrations: ['src/database/migrations/*.ts'],
});

export default AppDataSource;
