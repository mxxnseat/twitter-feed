import {
  mongodbConfig,
  MongodbConfig,
  postgresConfig,
  redisConfig,
  RedisModule,
  redisTTLsConfig,
} from '@lib/lib';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { appConfig, featureFlagsConfig, oryConfig } from './configs';
import { ValidationInterceptor } from './common/interceptors/validation.interceptor';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { PostsModule } from './app/posts/posts.module';
import { PostgresModule } from '@lib/lib/modules/postgres/postgres.module';
import { AuthModule } from './app/auth/auth.module';
import { FollowersModule } from './app/followers/followers.module';
import { FeedModule } from './app/feed/feed.module';
import { CacheModule } from '@lib/lib/modules/cache/cache.module';
import { UsersModule } from './app/users/users.module';

@Module({
  imports: [
    PostgresModule,
    RedisModule,
    CacheModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['apps/api-service/.env', '.env'],
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      load: [
        appConfig,
        redisConfig,
        redisTTLsConfig,
        featureFlagsConfig,
        postgresConfig,
        mongodbConfig,
        oryConfig,
      ],
    }),
    MongooseModule.forRootAsync({
      inject: [mongodbConfig.KEY],
      useFactory: (config: MongodbConfig) => ({
        uri: config.uri,
        autoCreate: false,
      }),
    }),
    AuthModule,
    PostsModule,
    FollowersModule,
    FeedModule,
    UsersModule,
  ],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: ValidationInterceptor,
    },
  ],
})
export class AppModule {}
