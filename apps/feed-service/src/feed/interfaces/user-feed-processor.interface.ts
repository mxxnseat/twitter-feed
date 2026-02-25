import { PostsModel, UserId } from '@lib/lib';

export interface UserFeedProcessorData {
  user_id: UserId;
  post: PostsModel;
}
