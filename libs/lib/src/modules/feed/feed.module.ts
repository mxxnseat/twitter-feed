import { Module } from '@nestjs/common';
import { FeedService } from './feed.service';
import { RedisModule } from '../redis';
import { UsersModule } from '../users';

@Module({
  imports: [RedisModule, UsersModule],
  providers: [FeedService],
  exports: [FeedService],
})
export class FeedModule {}
