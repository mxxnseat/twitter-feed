import { registerAs, type ConfigType } from '@nestjs/config';

export const bullmqConfig = registerAs('bullmq', () => ({}));

export type BullmqConfig = ConfigType<typeof bullmqConfig>;
