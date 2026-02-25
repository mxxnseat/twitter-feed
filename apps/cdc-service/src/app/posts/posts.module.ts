import { Module } from '@nestjs/common';
import { PostsStream } from './streams/posts.stream';
import { KafkaConfig, kafkaConfig } from '@lib/lib/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { CDC_SERVICE_NAME } from '../../constants';

@Module({
  imports: [
    ClientsModule.registerAsync({
      clients: [
        {
          name: CDC_SERVICE_NAME,
          inject: [kafkaConfig.KEY],
          useFactory: (kc: KafkaConfig) => ({
            transport: Transport.KAFKA,
            options: {
              producerOnlyMode: true,
              client: {
                brokers: kc.brokers,
              },
            },
          }),
        },
      ],
    }),
  ],
  providers: [PostsStream],
  exports: [PostsStream],
})
export class PostsModule {}
