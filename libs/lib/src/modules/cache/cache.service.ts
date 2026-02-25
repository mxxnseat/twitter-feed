import { Inject, Injectable } from '@nestjs/common';
import { REDIS_CLIENT } from '../redis';
import Redis from 'ioredis';

@Injectable()
export class CacheService {
  constructor(@Inject(REDIS_CLIENT) private readonly redisService: Redis) {}

  public async get<T>(key: string): Promise<T | null> {
    const value = await this.redisService.get(key);
    if (!value) {
      return null;
    }
    return JSON.parse(value) as T;
  }

  public async set<T>(key: string, value: T, ttl?: number): Promise<void> {
    const stringifiedValue = JSON.stringify(value);
    if (ttl) {
      await this.redisService.setex(key, ttl, stringifiedValue);
    } else {
      await this.redisService.set(key, stringifiedValue);
    }
  }

  public async delete(key: string): Promise<void> {
    await this.redisService.del(key);
  }
}
