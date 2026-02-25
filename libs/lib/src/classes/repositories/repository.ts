import { DateTime } from 'luxon';
import { Model } from 'mongoose';
import { BaseModel } from './base.model';
import { IListResponse, IRepository } from './repository.interface';
import { buildListResponse } from './utils';

export abstract class Repository<T extends BaseModel>
  implements IRepository<T>
{
  constructor(private readonly model: Model<T>) {}

  public async list(options?: Record<string, any>): Promise<IListResponse<T>> {
    const data = await this.model.find(options);
    return buildListResponse(data);
  }

  public async create(
    post: Omit<T, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>,
  ): Promise<T> {
    const result = await this.model.create({
      ...post,
      ...this.getTimestamps(),
    } as T);
    return result.toJSON();
  }

  public async retrieve(id: string): Promise<T | null> {
    const result = await this.model.findById(id);
    return result?.toJSON() ?? null;
  }

  public async delete(id: string): Promise<T | null> {
    const now = DateTime.now().toMillis();
    return (
      (
        await this.model.findOneAndUpdate({ _id: id }, { deleted_at: now })
      )?.toJSON() ?? null
    );
  }

  public async bulkCreate(
    posts: Omit<T, 'created_at' | 'updated_at' | 'deleted_at'>[],
  ): Promise<T[]> {
    const result = await this.model.insertMany(
      posts.map(
        (post) =>
          ({
            ...post,
            ...this.getTimestamps(),
          }) as T,
      ),
    );
    return result.map((item) => item.toJSON());
  }

  protected getTimestamps(): {
    created_at: number;
    updated_at: number;
    deleted_at: number | null;
  } {
    const now = DateTime.now().toMillis();
    return {
      created_at: now,
      updated_at: now,
      deleted_at: null,
    };
  }
}
