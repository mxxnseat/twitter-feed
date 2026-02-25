import { Inject, Injectable } from '@nestjs/common';
import { RingBufferService } from '../redis';
import { PostsModel } from '../posts';
import { redisTTLsConfig, type RedisTTLsConfig } from '../../config';
import { User, UserId, UsersService } from '../users';
import { buildListResponse } from '@lib/lib/classes/repositories/utils';
import { IListResponse } from '@lib/lib/classes';

@Injectable()
export class FeedService {
  constructor(
    @Inject(redisTTLsConfig.KEY)
    private readonly redisTTLsConfig: RedisTTLsConfig,
    private readonly ringBufferService: RingBufferService,
    private readonly usersService: UsersService,
  ) {}

  public async list(userId: UserId): Promise<IListResponse<PostsModel>> {
    const feed = await this.ringBufferService.read<PostsModel>(
      this.buildListKey(userId),
    );
    const enhancedFeed = await Promise.all(
      feed.map(async (post) => {
        return this.enhancePost(post);
      }),
    );
    // Send event about feeds.read to generate next page, but keep it unimplemented for now
    return buildListResponse(enhancedFeed);
  }

  public async addPostToFeed(userId: UserId, post: PostsModel): Promise<void> {
    await this.ringBufferService.write(
      this.buildListKey(userId),
      post,
      this.buildLinkKey(userId, post.id),
      { ttl: this.redisTTLsConfig.userFeed },
    );
  }

  private buildLinkKey(userId: UserId, postId: string): string {
    return `feed:${userId}:posts:${postId}`;
  }
  private buildListKey(userId: UserId): string {
    return `feed:${userId}`;
  }
  private async enhancePost(post: PostsModel): Promise<PostsModel> {
    const user = await this.usersService.retrieve(post.author as number);
    return {
      ...post,
      author: user as User,
    };
  }
}
