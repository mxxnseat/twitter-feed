/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
import { Inject } from '@nestjs/common';
import {
  IListResponse,
  IRepository,
  OmitDefaultFields,
  RepositoryListFindOptions,
  RepositoryListOptions,
} from './repository.interface';
import { POSTGRES_CONNECTION } from '../../modules/postgres/constants';
import type {
  TableSchemas,
  DrizzleConnection,
} from '../../modules/postgres/schemas/schema';
import { DBQueryConfigOrderByObject, eq, getTableName } from 'drizzle-orm';
import { buildListResponse } from './utils';

export abstract class PostgresRepository<T extends Record<string, any>>
  implements IRepository<T>
{
  @Inject(POSTGRES_CONNECTION)
  protected readonly db: DrizzleConnection;
  private readonly tableName: TableSchemas['_']['name'];
  constructor(private readonly schema: TableSchemas) {
    this.tableName = getTableName(schema);
  }

  public async list<R extends T = T>(
    findOptions?: RepositoryListFindOptions<R>,
    options: RepositoryListOptions<R> = { limit: 10, offset: 0, orderBy: [] },
  ): Promise<IListResponse<R>> {
    // @ts-ignore
    const result = await this.db.query[this.tableName].findMany({
      where: findOptions,
      orderBy: this.buildOrderBy(options.orderBy as string[]),
      limit: options.limit,
      offset: options.offset,
      with: this.buildWith(options.expand),
    });
    return buildListResponse(result as unknown as R[]);
  }

  public async create(payload: OmitDefaultFields<T>): Promise<T> {
    const result = await this.db
      .insert(this.schema)
      // @ts-ignore
      .values(payload)
      .returning();
    return result[0] as unknown as T;
  }

  public async retrieve(id: string | number): Promise<T | null> {
    // @ts-ignore
    const result = await this.db.query[this.tableName].findFirst({
      where: { id: id as any },
    });
    return (result as unknown as T) ?? null;
  }

  public async delete(id: string): Promise<T | null> {
    const result = await this.db
      .delete(this.schema)
      .where(eq(this.schema.id, id as any))
      .returning();
    return (result[0] as unknown as T) ?? null;
  }

  private buildOrderBy(
    orderBy: (keyof T)[] = [],
  ): DBQueryConfigOrderByObject<T> {
    return orderBy.reduce((acc, key: string) => {
      const firstSymbol = key.charAt(0);
      const direction = firstSymbol === '-' ? 'desc' : 'asc';
      return { ...acc, [key]: direction };
    }, {}) as DBQueryConfigOrderByObject<T>;
  }

  private buildWith(expand: string[] = []): Record<string, boolean> {
    return expand.reduce((acc, key: string) => {
      return { ...acc, [key]: true };
    }, {});
  }
}
