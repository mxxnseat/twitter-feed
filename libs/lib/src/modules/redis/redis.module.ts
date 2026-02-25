import { RedisConfig, redisConfig } from '@lib/lib/config/redis.config';
import { Global, Module } from '@nestjs/common';
import { REDIS_CLIENT } from './constants';
import Redis from 'ioredis';
import { RingBufferService } from './services';

@Global()
@Module({
  providers: [
    {
      provide: REDIS_CLIENT,
      inject: [redisConfig.KEY],
      useFactory: async (config: RedisConfig) => {
        const client = new Redis({
          host: config.host,
          port: config.port,
          password: config.password,
          maxRetriesPerRequest: null,
        });
        await client.ping();
        return client;
      },
    },
    RingBufferService,
  ],
  exports: [REDIS_CLIENT, RingBufferService],
})
export class RedisModule {}
