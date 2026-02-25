import { Module } from '@nestjs/common';
import { SeedsController } from './seeds.controller';
import { mongodbConfig, MongodbConfig, UserModel, UserSchema } from '@lib/lib';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['apps/seeds/.env', '.env'],
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      load: [mongodbConfig],
    }),
    MongooseModule.forRootAsync({
      inject: [mongodbConfig.KEY],
      useFactory: (config: MongodbConfig) => ({
        uri: config.uri,
        autoCreate: false,
      }),
    }),
    MongooseModule.forFeature([{ name: UserModel.name, schema: UserSchema }]),
  ],
  controllers: [SeedsController],
})
export class AppModule {}
