import { MongodbConfig, mongodbConfig } from '@lib/lib';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { MongodbStreamModule } from './mongodb-cdc/mongodb-stream.module';
import { kafkaConfig } from '@lib/lib/config';
import { PostsModule } from './app/posts/posts.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['apps/cdc-service/.env', '.env'],
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      load: [kafkaConfig, mongodbConfig],
    }),
    MongooseModule.forRootAsync({
      inject: [mongodbConfig.KEY],
      useFactory: (config: MongodbConfig) => ({
        uri: config.uri,
        autoCreate: false,
      }),
    }),
    MongodbStreamModule,
    PostsModule,
  ],
})
export class AppModule {}
