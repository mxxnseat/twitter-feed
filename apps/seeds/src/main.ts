import { NestFactory } from '@nestjs/core';
import { FastifyAdapter } from '@nestjs/platform-fastify';
import { AppModule } from './app.module';

async function bootstrap() {
  const fastifyAdapter = new FastifyAdapter();
  const app = await NestFactory.create(AppModule, fastifyAdapter);
  await app.listen(4567, '127.0.0.1');
}

void bootstrap();
