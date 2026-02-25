import { InjectModel } from '@nestjs/mongoose';
import { PostsModel } from './posts.model';
import { Model } from 'mongoose';
import { Repository } from '@lib/lib/classes';

export class PostsRepository extends Repository<PostsModel> {
  constructor(
    @InjectModel(PostsModel.name)
    private readonly postsModel: Model<PostsModel>,
  ) {
    super(postsModel);
  }
}
