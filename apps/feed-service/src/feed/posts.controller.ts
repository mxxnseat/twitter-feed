import { PostCreatedEvent } from '@lib/lib/events/posts';
import { InjectQueue } from '@nestjs/bullmq';
import { Controller, UseInterceptors } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { Queue } from 'bullmq';
import { FEED_QUEUE, PREPARE_FEED_JOB } from './constants';
import { PostsModel } from '@lib/lib';
import { CelebretiesInterceptor } from './interceptors/celebreties.interceptor';

@Controller()
export class PostsController {
  constructor(
    @InjectQueue(FEED_QUEUE) private readonly feedQueue: Queue<PostsModel>,
  ) {}

  @EventPattern('posts.created')
  @UseInterceptors(CelebretiesInterceptor)
  public async handlePostsCreatedEvent(
    @Payload() { payload }: PostCreatedEvent,
  ): Promise<void> {
    await this.feedQueue.add(PREPARE_FEED_JOB, payload, {
      jobId: payload.id,
    });
  }
}
