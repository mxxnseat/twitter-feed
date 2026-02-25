import { registerAs, ConfigType } from '@nestjs/config';

export const featureFlagsConfig = registerAs('featureFlags', () => ({
  enableDevAuth: process.env.ENABLE_DEV_AUTH
    ? process.env.ENABLE_DEV_AUTH === 'true'
    : false,
}));

export type FeatureFlagsConfig = ConfigType<typeof featureFlagsConfig>;
