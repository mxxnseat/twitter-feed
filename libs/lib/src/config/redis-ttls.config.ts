import { registerAs, type ConfigType } from '@nestjs/config';
import { Duration } from 'luxon';

export const redisTTLsConfig = registerAs('redisTTLs', () => ({
  feedProcessorCheckpoint: Duration.fromObject({ weeks: 1 }).as('seconds'),
  userFeed: Duration.fromObject({ weeks: 1 }).as('seconds'),
}));

export type RedisTTLsConfig = ConfigType<typeof redisTTLsConfig>;
