import { ConfigType, registerAs } from '@nestjs/config';

export const postgresConfig = registerAs('postgres', () => ({
  host: process.env.POSTGRESQL_HOST ?? 'localhost',
  port: process.env.POSTGRESQL_PORT ? +process.env.POSTGRESQL_PORT : 5432,
  username: process.env.POSTGRESQL_USERNAME ?? 'postgres',
  password: process.env.POSTGRESQL_PASSWORD ?? 'postgres',
  database: process.env.POSTGRESQL_DATABASE ?? 'postgres',
  ssl: process.env.POSTGRESQL_SSL === 'true',
}));

export type PostgresConfig = ConfigType<typeof postgresConfig>;
