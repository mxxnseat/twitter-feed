import {
  MONGODB_STREAM_OPERATIONS,
  MongodbStream,
  ProcessPayload,
  WorkerHost,
} from '../../../mongodb-cdc';
import {
  KafkaProducer,
  PostsDocument,
  PostsModel,
  PostsSchema,
} from '@lib/lib';
import { Inject } from '@nestjs/common';
import { type ClientKafkaProxy } from '@nestjs/microservices';
import { CDC_SERVICE_NAME } from '../../../constants';
import { PostCreatedEvent } from '@lib/lib/events/posts';

@MongodbStream({
  schema: PostsSchema,
  operations: [
    MONGODB_STREAM_OPERATIONS.UPDATE,
    MONGODB_STREAM_OPERATIONS.INSERT,
  ],
})
export class PostsStream extends WorkerHost<PostsModel> {
  private readonly producer: KafkaProducer<PostsModel>;
  constructor(
    @Inject(CDC_SERVICE_NAME) private readonly cdcService: ClientKafkaProxy,
  ) {
    super();
    this.producer = new KafkaProducer<PostsDocument>(this.cdcService);
  }

  public process(data: ProcessPayload<PostsModel>): void {
    this.producer.publish(new PostCreatedEvent(data.payload));
  }
}
