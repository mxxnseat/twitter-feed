import { MongooseModule } from '@nestjs/mongoose';
import { PostsModel, PostsSchema } from './posts.model';
import { PostsRepository } from './posts.repository';
import { PostsService } from './posts.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: PostsModel.name, schema: PostsSchema }]),
  ],
  providers: [PostsService, PostsRepository],
  exports: [PostsService],
})
export class PostsModule {}
