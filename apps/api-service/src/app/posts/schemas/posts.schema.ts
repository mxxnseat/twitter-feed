import { Type, type Static } from '@sinclair/typebox';

export const createPostBodySchema = Type.Object(
  {
    text: Type.String(),
  },
  { $id: 'createPostBody', additionalProperties: false },
);

export type CreatePostBody = Static<typeof createPostBodySchema>;

export const postDtoSchema = Type.Object(
  {
    id: Type.String(),
    text: Type.String(),
    author: Type.String(),
  },
  { $id: 'post', additionalProperties: false },
);

export type PostDto = Static<typeof postDtoSchema>;
