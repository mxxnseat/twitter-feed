import { PostgresRepository } from '@lib/lib/classes/repositories';
import { usersFollowersTable } from '../postgres/schemas/schema';
import { UsersFollowers } from './followers.interface';
import { Injectable } from '@nestjs/common';
import { InjectTable } from '../postgres/decorators';

@Injectable()
export class FollowersRepository extends PostgresRepository<UsersFollowers> {
  constructor(
    @InjectTable('users_followers')
    followersTable: typeof usersFollowersTable,
  ) {
    super(followersTable);
  }
}
