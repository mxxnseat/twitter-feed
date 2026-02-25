import { Event } from '@lib/lib/classes';
import { Topic } from '@lib/lib/decorators';
import { PostsModel } from '@lib/lib/modules/posts';

@Topic('posts.created')
export class PostCreatedEvent extends Event<PostsModel> {
  constructor(public readonly payload: PostsModel) {
    super(payload);
  }
}
