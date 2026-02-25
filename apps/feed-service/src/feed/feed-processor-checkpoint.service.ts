import { Injectable } from '@nestjs/common';
import { REDIS_CLIENT } from '@lib/lib/modules/redis';
import Redis from 'ioredis';
import { Inject } from '@nestjs/common';
import { redisTTLsConfig, type RedisTTLsConfig, type UserId } from '@lib/lib';

@Injectable()
export class FeedProcessorCheckpointService {
  constructor(
    @Inject(REDIS_CLIENT) private readonly redisClient: Redis,
    @Inject(redisTTLsConfig.KEY) private readonly redisTTLs: RedisTTLsConfig,
  ) {}

  public async setCheckpoint(
    postId: string,
    userId: UserId,
    lastId: number,
  ): Promise<void> {
    const key = this.getCheckpointKey(postId, userId);
    await this.redisClient.setex(
      key,
      this.redisTTLs.feedProcessorCheckpoint,
      lastId,
    );
  }

  public async getCheckpoint(postId: string, userId: UserId): Promise<number> {
    const key = this.getCheckpointKey(postId, userId);
    const result = await this.redisClient.get(key);
    return result ? +result : 0;
  }

  private getCheckpointKey(postId: string, userId: UserId): string {
    return `twitter:feed-processor:checkpoint:${postId}:user:${userId}`;
  }
}
