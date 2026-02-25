import { DynamicModule, Global, Logger, Module } from '@nestjs/common';
import { PostgresConfig, postgresConfig } from '../../config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { POSTGRES_CONNECTION, POSTGRES_TABLE_TOKEN_FACTORY } from './constants';
import { relations } from './schemas/schema';
import { PostgresModuleOptions } from './interfaces/postgres-module-options.interface';

@Global()
@Module({
  providers: [
    {
      provide: POSTGRES_CONNECTION,
      inject: [postgresConfig.KEY],
      useFactory: async (config: PostgresConfig) => {
        const logger = new Logger('PostgresModule');
        const db = drizzle({
          relations: relations,
          connection: {
            host: config.host,
            port: config.port,
            user: config.username,
            password: config.password,
            database: config.database,
            ssl: config.ssl,
          },
        });
        await db.execute('select 1');
        logger.log('Postgres connection established');
        return db;
      },
    },
  ],
  exports: [POSTGRES_CONNECTION],
})
export class PostgresModule {
  public static registerTable(
    options: PostgresModuleOptions | PostgresModuleOptions[],
  ): DynamicModule {
    const optionsArray = Array.isArray(options) ? options : [options];
    const providers = optionsArray.map(({ name, table }) => ({
      provide: POSTGRES_TABLE_TOKEN_FACTORY(name),
      useValue: table as unknown,
    }));
    return {
      module: PostgresModule,
      providers: providers,
      exports: providers,
    };
  }
}
