import { ConfigType, registerAs } from '@nestjs/config';

export const oryConfig = registerAs('ory', () => ({
  kratos_url: process.env.ORY_KRATOS_URL,
}));

export type OryConfig = ConfigType<typeof oryConfig>;
