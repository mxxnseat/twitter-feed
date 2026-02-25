import { PostsModel, PostsService } from '@lib/lib/modules/posts';
import { Body, Controller, Post } from '@nestjs/common';
import { AuthProtected } from '../auth/decorators';
import { User } from '../users/decorators';
import {
  createPostBodySchema,
  postDtoSchema,
  type CreatePostBody,
} from './schemas';
import { Schema } from '../../common/decorators';

@Controller('posts')
@AuthProtected()
export class PostsController {
  constructor(private readonly postsService: PostsService) {}
  @Post()
  @Schema({
    body: createPostBodySchema,
    response: postDtoSchema,
  })
  public async create(
    @User() userId: number,
    @Body() body: CreatePostBody,
  ): Promise<PostsModel> {
    const result = await this.postsService.create({
      ...body,
      author: userId,
    });
    return result;
  }
}
