import { Processor } from '@nestjs/bullmq';
import { FEED_QUEUE, USER_FEED_JOB, USER_FEED_QUEUE } from '../constants';
import { Job, Queue } from 'bullmq';
import {
  FollowersService,
  LoggerProcessor,
  Paginator,
  PostsModel,
  User,
  UsersFollowers,
  type IPaginatorResult,
} from '@lib/lib';
import { FeedProcessorCheckpointService } from '../feed-processor-checkpoint.service';
import { InjectQueue } from '@nestjs/bullmq';
import { UserFeedProcessorData } from '../interfaces';

@Processor(FEED_QUEUE, {
  concurrency: 20,
})
export class FeedProcessor extends LoggerProcessor {
  constructor(
    @InjectQueue(USER_FEED_QUEUE)
    private readonly userFeedQueue: Queue<UserFeedProcessorData>,
    private readonly feedProcessorCheckpointService: FeedProcessorCheckpointService,
    private readonly followersService: FollowersService,
  ) {
    super();
  }

  public async process({ data }: Job<PostsModel>): Promise<void> {
    for await (const users of await this.getPagination(data)) {
      await Promise.all(
        users.data.map(async (user) => {
          await this.userFeedQueue.add(
            USER_FEED_JOB,
            { user_id: user.id, post: data },
            { jobId: `${data.id}-${user.id}` },
          );
        }),
      );
      await this.feedProcessorCheckpointService.setCheckpoint(
        data.id,
        data.author as number,
        users.lastId,
      );
    }
  }

  private async getPagination(
    data: PostsModel,
  ): Promise<AsyncGenerator<IPaginatorResult<User, number>>> {
    const author = data.author as number;
    const lastId = await this.feedProcessorCheckpointService.getCheckpoint(
      data.id,
      author,
    );
    const paginator = new Paginator<User, number>({
      limit: 50,
      lastId: lastId,
    });
    return paginator.paginate(async (options) => {
      const { data: followers } = await this.followersService.list<
        UsersFollowers & { follower: User }
      >(
        {
          user_id: author,
          id: {
            gt: options.lastId,
          },
        },
        { limit: options.limit, expand: ['follower'] },
      );
      return followers.map((follower) => follower.follower);
    });
  }
}
