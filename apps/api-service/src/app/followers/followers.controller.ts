import { FollowersService, type UserId } from '@lib/lib';
import { Body, Controller, Post } from '@nestjs/common';
import { AuthProtected } from '../auth/decorators';
import {
  createUsersFollowersBodySchema,
  type CreateUsersFollowersBody,
} from './schemas';
import { Schema } from '../../common/decorators';
import { User } from '../users/decorators/user.decorator';

@Controller('followers')
@AuthProtected()
export class FollowersController {
  constructor(private readonly followersService: FollowersService) {}

  @Post()
  @Schema({
    body: createUsersFollowersBodySchema,
  })
  public async create(
    @Body() body: CreateUsersFollowersBody,
    @User() userId: UserId,
  ): Promise<void> {
    await this.followersService.create({
      user_id: body.user_id,
      follower_id: userId,
    });
  }
}
