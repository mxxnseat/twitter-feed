import { Type, type Static } from '@sinclair/typebox';
import { buildListSchema } from 'apps/api-service/src/common/schemas';
import { publicUserSchema } from '../../users/schemas';

export const feedSchema = Type.Object(
  {
    id: Type.String(),
    text: Type.String(),
    author: publicUserSchema,
    created_at: Type.Number(),
    updated_at: Type.Number(),
  },
  { $id: 'Feed', additionalProperties: false },
);

export const feedListSchema = buildListSchema(feedSchema);

export type FeedResponse = Static<typeof feedSchema>;
export type FeedListResponse = Static<typeof feedListSchema>;
