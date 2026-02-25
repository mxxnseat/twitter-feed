import { ClientKafkaProxy } from '@nestjs/microservices';
import { Event } from './base.event';
import { Reflector } from '@nestjs/core';
import { TOPIC_METADATA } from '../constants';
import { Logger } from '@nestjs/common';

export class KafkaProducer<T> {
  private readonly logger = new Logger(KafkaProducer.name);
  private readonly reflector = new Reflector();
  constructor(private readonly client: ClientKafkaProxy) {}

  public publish(event: Event<T>): void {
    const topic = this.getTopic(event);
    const payload = event.serialize();
    this.client.emit(topic, payload).subscribe({
      next: () => {
        this.logger.log(
          `Event ${event.constructor.name} published to topic ${topic}`,
        );
      },
      error: (error) => {
        this.logger.error(
          `Error publishing event ${event.constructor.name} to topic ${topic}: ${error}`,
        );
      },
    });
  }

  private getTopic(event: Event<T>): string {
    return this.reflector.get(TOPIC_METADATA, event.constructor);
  }
}
