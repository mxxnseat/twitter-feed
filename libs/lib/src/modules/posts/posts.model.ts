import { Prop, Schema } from '@nestjs/mongoose';
import { BaseModel } from '@lib/lib/classes/repositories';
import { HydratedDocument } from 'mongoose';
import { prepareSchema } from '@lib/lib/utils';
import { User } from '../users';

export type PostsDocument = HydratedDocument<PostsModel>;

@Schema({
  collection: 'posts',
  versionKey: false,
  toJSON: {
    transform: (_, ret) => {
      const { _id, ...result } = ret;
      return {
        id: _id.toString(),
        ...result,
      };
    },
  },
})
export class PostsModel extends BaseModel {
  @Prop({ required: true, type: String, minLength: 1, maxLength: 280 })
  text: string;

  @Prop({
    required: true,
    type: Number,
  })
  author: number | User;
}

export const PostsSchema = prepareSchema(PostsModel);
