import { registerAs, type ConfigType } from '@nestjs/config';

export const redisConfig = registerAs('redis', () => ({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT ? +process.env.REDIS_PORT : 6379,
  password: process.env.REDIS_PASSWORD ?? undefined,
  prefix: process.env.REDIS_PREFIX ?? 'twitter',
}));

export type RedisConfig = ConfigType<typeof redisConfig>;
