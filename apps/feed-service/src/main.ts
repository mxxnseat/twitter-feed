import { NestFactory } from '@nestjs/core';
import { KafkaOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<KafkaOptions>(AppModule, {
    transport: Transport.KAFKA,
    options: {
      consumer: {
        groupId: 'feed-service',
      },
      producerOnlyMode: false,
      client: {
        // TODO: Get from environment variables
        brokers: ['localhost:9092'],
      },
    },
  });
  await app.listen();
}
void bootstrap();
