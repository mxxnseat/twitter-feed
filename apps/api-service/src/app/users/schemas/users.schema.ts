import { Type } from '@sinclair/typebox';

export const userSchema = Type.Object(
  {
    id: Type.Number(),
    username: Type.String(),
    email: Type.String(),
    created_at: Type.Number(),
    updated_at: Type.Number(),
  },
  { $id: 'User', additionalProperties: false },
);

export const publicUserSchema = Type.Pick(userSchema, ['id', 'username'], {
  $id: 'PublicUser',
  additionalProperties: false,
});
