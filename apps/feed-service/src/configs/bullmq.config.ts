import { ConfigType, registerAs } from '@nestjs/config';

export const bullmqConfig = registerAs('bullmq', () => ({
  prefix: process.env.BULLMQ_PREFIX ?? 'twitter-feed-service-jobs',
}));

export type BullmqConfig = ConfigType<typeof bullmqConfig>;
