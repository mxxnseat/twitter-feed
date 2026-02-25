import { FeedService, type UserId } from '@lib/lib';
import { AuthProtected } from '../auth/decorators';
import { Controller, Get } from '@nestjs/common';
import { User } from '../users/decorators';
import { Schema } from '../../common/decorators';
import { FeedListResponse, feedListSchema } from './schemas/feed.schema';

@Controller('feed')
@AuthProtected()
export class FeedController {
  constructor(private readonly feedService: FeedService) {}

  @Get()
  @Schema({
    response: feedListSchema,
  })
  public async list(@User() userId: UserId): Promise<FeedListResponse> {
    return (await this.feedService.list(userId)) as FeedListResponse;
  }
}
