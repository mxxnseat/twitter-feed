import { Inject, Injectable } from '@nestjs/common';
import { REDIS_CLIENT } from '../constants';
import Redis from 'ioredis';
import { IRingBufferOptions } from '../interfaces';

@Injectable()
export class RingBufferService {
  constructor(@Inject(REDIS_CLIENT) private readonly redisClient: Redis) {}

  public async read<T>(listKey: string): Promise<T[]> {
    const values = await this.redisClient.lrange(listKey, 0, -1);
    return values.map((value) => JSON.parse(value) as T);
  }

  public async write<T>(
    listKey: string,
    value: T,
    linkKey?: string,
    options: IRingBufferOptions = { maxSize: 20, ttl: 0 },
  ): Promise<void> {
    const maxSize = options.maxSize ?? 20;

    const pipeline = this.redisClient.pipeline();
    const stringifiedValue = JSON.stringify(value);

    if (linkKey) {
      this.resolveTTL((ttl) => {
        pipeline.setex(linkKey, ttl, stringifiedValue);
      }, options.ttl);
    }

    pipeline.lpush(listKey, stringifiedValue);
    pipeline.ltrim(listKey, 0, maxSize - 1);

    this.resolveTTL((ttl) => {
      pipeline.expire(listKey, ttl);
    }, options.ttl);

    await pipeline.exec();
  }

  public async delete(linkKey: string, listKey: string): Promise<void> {
    const pipeline = this.redisClient.pipeline();
    const value = await this.redisClient.get(linkKey);
    if (value) {
      pipeline.del(linkKey);
      pipeline.lrem(listKey, 1, value);
    }
    await pipeline.exec();
  }

  private resolveTTL(callback: (ttl: number) => void, ttl?: number): void {
    if (ttl) {
      callback(ttl);
    }
  }
}
