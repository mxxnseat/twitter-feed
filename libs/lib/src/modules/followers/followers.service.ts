import { Injectable } from '@nestjs/common';
import { FollowersRepository } from './followers.repository';
import { UsersFollowers } from './followers.interface';
import {
  OmitDefaultFields,
  RepositoryListFindOptions,
  RepositoryListOptions,
  IListResponse,
} from '@lib/lib/classes/repositories';

@Injectable()
export class FollowersService {
  constructor(private readonly followersRepository: FollowersRepository) {}

  public async list<T extends UsersFollowers>(
    findOptions?: RepositoryListFindOptions<T>,
    options?: RepositoryListOptions<T>,
  ): Promise<IListResponse<T>> {
    return await this.followersRepository.list<T>(findOptions, options);
  }

  public async create(
    payload: OmitDefaultFields<UsersFollowers>,
  ): Promise<UsersFollowers> {
    return await this.followersRepository.create(payload);
  }
}
