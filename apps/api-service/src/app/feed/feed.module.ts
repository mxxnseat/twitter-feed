import { Module } from '@nestjs/common';
import { FeedModule as FeedModuleLib } from '@lib/lib';
import { FeedController } from './feed.controller';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [FeedModuleLib, AuthModule],
  controllers: [FeedController],
})
export class FeedModule {}
