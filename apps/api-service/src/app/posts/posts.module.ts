import { Module } from '@nestjs/common';
import { PostsModule as PostsModuleLib } from '@lib/lib/modules/posts';
import { PostsController } from './posts.controller';
import { AuthModule } from '../auth/auth.module';
import { UsersModule } from '@lib/lib';

@Module({
  imports: [PostsModuleLib, UsersModule, AuthModule],
  controllers: [PostsController],
})
export class PostsModule {}
