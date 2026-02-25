import { NestFactory } from '@nestjs/core';
import { KafkaOptions } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<KafkaOptions>(AppModule);
  app.enableShutdownHooks();
  await app.listen();
}
void bootstrap();
