import { Module } from '@nestjs/common';
import { FollowersController } from './followers.controller';
import { AuthModule } from '../auth/auth.module';
import { FollowersModule as FollowersModuleLib } from '@lib/lib';

@Module({
  imports: [FollowersModuleLib, AuthModule],
  controllers: [FollowersController],
})
export class FollowersModule {}
