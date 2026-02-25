import { PostsModel, UserModel } from '@lib/lib';
import { Body, Controller, Post } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { faker } from '@faker-js/faker';
import { DateTime } from 'luxon';

@Controller('seeds')
export class SeedsController {
  constructor(
    @InjectModel(UserModel.name) private readonly usersModel: Model<UserModel>,
    @InjectModel(PostsModel.name)
    private readonly postsModel: Model<PostsModel>,
  ) {}

  @Post()
  public async create(
    @Body() payload: { count: number; seed_names: string[] },
  ) {
    const response: Record<string, boolean> = {};
    await Promise.allSettled(
      payload.seed_names.map(async (seed_name) => {
        if (seed_name === 'users') {
          try {
            await this.userBuilder(payload.count);
            response.users = true;
          } catch (e) {
            console.error(e);
            response.users = false;
          }
        }
        if (seed_name === 'posts') {
          try {
            await this.postBuilder(payload.count);
            response.posts = true;
          } catch (e) {
            console.error(e);
            response.posts = false;
          }
        }
      }),
    );
    return response;
  }

  private async userBuilder(count: number) {
    await this.runner<UserModel>(
      () => {
        return {
          created_at: DateTime.now().toMillis(),
          updated_at: DateTime.now().toMillis(),
          deleted_at: null,
          username: faker.internet.username(),
          email: faker.internet.email(),
        };
      },
      async (batch) => {
        await this.usersModel.insertMany(batch);
      },
      { count },
    );
  }

  private async postBuilder(count: number) {
    // LAZY
    await this.runner<PostsModel>(
      () => {
        return {} as any;
      },
      async (batch) => {
        await this.postsModel.insertMany(batch);
      },
      { count },
    );
  }

  private async runner<T>(
    builder: () => T,
    callback: (batch: T[]) => Promise<void>,
    { count }: { count: number },
  ): Promise<void> {
    const BATCH = 10000;

    while (count > 0) {
      const batch = count > BATCH ? BATCH : count;
      const data: T[] = Array(batch).fill(null) as T[];
      data.forEach((_, index) => {
        const payload = builder();
        data[index] = payload;
      });
      await callback(data);
      count -= batch;
    }
  }
}
