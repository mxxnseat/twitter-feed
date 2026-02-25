import { Module } from '@nestjs/common';
import { PostsController } from './posts.controller';
import { PostsModule } from '@lib/lib/modules/posts';
import { BullModule } from '@nestjs/bullmq';
import { FEED_QUEUE, USER_FEED_QUEUE } from './constants';
import { FeedProcessor, UserFeedProcessor } from './processors';
import { FeedProcessorCheckpointService } from './feed-processor-checkpoint.service';
import {
  FollowersModule,
  FeedModule as FeedModuleLib,
  UsersModule as UsersModuleLib,
} from '@lib/lib';
import { CelebretiesInterceptor } from './interceptors/celebreties.interceptor';

@Module({
  imports: [
    PostsModule,
    FollowersModule,
    FeedModuleLib,
    UsersModuleLib,
    BullModule.registerQueue({ name: FEED_QUEUE }, { name: USER_FEED_QUEUE }),
  ],
  controllers: [PostsController],
  providers: [
    FeedProcessor,
    UserFeedProcessor,
    FeedProcessorCheckpointService,
    CelebretiesInterceptor,
  ],
})
export class FeedModule {}
