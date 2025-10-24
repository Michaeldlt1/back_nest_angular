import { config } from 'dotenv';
import { DataSource } from 'typeorm';

const env=process.env.NODE_ENV||'development';
config({
  override: true,
  path: `.env.${env}`,
  debug: true,
});

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '12345',
  database: process.env.DB_NAME || 'backend_md',
  entities: ['src/**/*.entity{.ts,.js}'],
  migrations: ['src/database/migrations/*.ts'],
});