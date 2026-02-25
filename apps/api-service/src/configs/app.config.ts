import { ConfigType, registerAs } from '@nestjs/config';

export const appConfig = registerAs('app', () => ({
  port: process.env.APP_PORT ? parseInt(process.env.APP_PORT) : 8080,
  host: process.env.APP_HOST ? process.env.APP_HOST : '0.0.0.0',
}));

export type AppConfig = ConfigType<typeof appConfig>;
