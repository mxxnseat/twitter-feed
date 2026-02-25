import { defineConfig } from 'drizzle-kit';

console.log(
  process.env.POSTGRESQL_HOST,
  process.env.POSTGRESQL_PORT,
  process.env.POSTGRESQL_USERNAME,
  process.env.POSTGRESQL_PASSWORD,
  process.env.POSTGRESQL_DATABASE,
);
export default defineConfig({
  dialect: 'postgresql',
  dbCredentials: {
    host: process.env.POSTGRESQL_HOST ?? 'localhost',
    port: process.env.POSTGRESQL_PORT ? +process.env.POSTGRESQL_PORT : 5432,
    user: process.env.POSTGRESQL_USERNAME ?? 'postgres',
    password: process.env.POSTGRESQL_PASSWORD ?? 'password',
    database: process.env.POSTGRESQL_DATABASE ?? 'postgres',
    ssl: false,
  },
  out: './migrations/postgres',
  schema: './libs/lib/src/modules/postgres/schemas/schema.ts',
});
