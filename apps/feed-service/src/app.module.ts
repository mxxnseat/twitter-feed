import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import {
  MongodbConfig,
  mongodbConfig,
  postgresConfig,
  redisConfig,
  redisTTLsConfig,
} from '@lib/lib';
import { MongooseModule } from '@nestjs/mongoose';
import { FeedModule } from './feed/feed.module';
import { BullModule } from '@nestjs/bullmq';
import { BullmqConfig, bullmqConfig } from './configs';
import { REDIS_CLIENT, RedisModule } from '@lib/lib/modules/redis';
import Redis from 'ioredis';
import { PostgresModule } from '@lib/lib/modules/postgres/postgres.module';

@Module({
  imports: [
    // We want to pass variables from .env directly to the libraries, e.g kafka
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['apps/feed-service/.env', '.env'],
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      load: [
        mongodbConfig,
        postgresConfig,
        redisConfig,
        bullmqConfig,
        redisTTLsConfig,
      ],
    }),
    MongooseModule.forRootAsync({
      inject: [mongodbConfig.KEY],
      useFactory: (config: MongodbConfig) => ({
        uri: config.uri,
        autoCreate: false,
      }),
    }),
    BullModule.forRootAsync({
      imports: [RedisModule],
      inject: [bullmqConfig.KEY, REDIS_CLIENT],
      useFactory: (bullmqConfig: BullmqConfig, redisClient: Redis) => ({
        prefix: bullmqConfig.prefix,
        connection: redisClient,
      }),
    }),
    FeedModule,
    RedisModule,
    PostgresModule,
  ],
})
export class AppModule {}
