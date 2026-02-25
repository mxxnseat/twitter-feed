import { Injectable } from '@nestjs/common';
import { PostsRepository } from './posts.repository';
import { PostsModel } from './posts.model';
import {
  IListResponse,
  RepositoryListFindOptions,
} from '@lib/lib/classes/repositories';

@Injectable()
export class PostsService {
  constructor(private readonly postsRepository: PostsRepository) {}

  public async list(
    options?: RepositoryListFindOptions<PostsModel>,
  ): Promise<IListResponse<PostsModel>> {
    return await this.postsRepository.list(options);
  }

  public async create(
    post: Omit<PostsModel, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>,
  ): Promise<PostsModel> {
    return await this.postsRepository.create(post);
  }

  public async delete(id: string): Promise<void> {
    await this.postsRepository.delete(id);
  }
}
