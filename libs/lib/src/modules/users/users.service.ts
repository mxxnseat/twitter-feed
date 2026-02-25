import {
  IListResponse,
  OmitDefaultFields,
  RepositoryListFindOptions,
  RepositoryListOptions,
} from '@lib/lib';
import { User } from './users.interfaces';
import { UserRepository } from './users.repository';
import { Injectable } from '@nestjs/common';
import { Cacheable } from '../cache';

@Injectable()
export class UsersService {
  constructor(private readonly userRepository: UserRepository) {}

  public async retrieveBySubId(subId: string): Promise<User | null> {
    const {
      data: [user],
    } = await this.list({ sub_id: subId }, { limit: 1 });
    return user ?? null;
  }

  public async list(
    findOptions?: RepositoryListFindOptions<User>,
    options?: RepositoryListOptions<User>,
  ): Promise<IListResponse<User>> {
    return await this.userRepository.list(findOptions, options);
  }

  public async create(user: OmitDefaultFields<User>): Promise<User> {
    return await this.userRepository.create(user);
  }

  @Cacheable({ key: (id: number) => `users:retrieve:id:${id}` })
  public async retrieve(id: number): Promise<User | null> {
    return this.userRepository.retrieve(id);
  }
}
