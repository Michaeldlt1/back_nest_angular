import { DataSource } from 'typeorm';
import { ConfigService } from '../config/config.service';

export const databaseProviders = [
  {
    provide: 'DATABASE_CONNECTION',
    useFactory: (configService: ConfigService) => {
      const dataSource = new DataSource({
        type: 'postgres',
        host: configService.get('HOST') || 'localhost',
        port: Number(configService.get('DB_PORT')) || 5432,
        username: configService.get('DB_USER') || 'postgres',
        password: configService.get('DB_PASSWORD') || '12345',
        database: configService.get('DB_NAME') || 'backend_md',
      });

      return dataSource.initialize();
    },
    inject: [ConfigService],
  },
];
