import { Static, Type } from '@sinclair/typebox';

export const createUsersFollowersBodySchema = Type.Object(
  {
    user_id: Type.Number(),
  },
  {
    $id: 'createUsersFollowersBody',
    additionalProperties: false,
  },
);

export type CreateUsersFollowersBody = Static<
  typeof createUsersFollowersBodySchema
>;
