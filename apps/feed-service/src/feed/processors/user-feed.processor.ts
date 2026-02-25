import { FeedService, LoggerProcessor } from '@lib/lib';
import { Processor } from '@nestjs/bullmq';
import { USER_FEED_QUEUE } from '../constants';
import { Job } from 'bullmq';
import { UserFeedProcessorData } from '../interfaces';

@Processor(USER_FEED_QUEUE, { concurrency: 100 })
export class UserFeedProcessor extends LoggerProcessor {
  constructor(private readonly feedService: FeedService) {
    super();
  }

  public async process({
    data: { post, user_id },
  }: Job<UserFeedProcessorData>): Promise<void> {
    await this.feedService.addPostToFeed(user_id, post);
  }
}
