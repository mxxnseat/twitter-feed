import { Static, Type } from '@sinclair/typebox';

export const authCallbackRegistrationBodySchema = Type.Object(
  {
    customData: Type.Object({}),
    traits: Type.Object({
      email: Type.String(),
    }),
    userId: Type.String(),
  },
  { additionalProperties: false },
);

export type AuthCallbackRegistrationBody = Static<
  typeof authCallbackRegistrationBodySchema
>;
