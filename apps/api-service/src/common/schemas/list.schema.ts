import { TSchema, Type } from '@sinclair/typebox';

export const buildListSchema = <T extends TSchema>(schema: T) => {
  return Type.Object({
    data: Type.Array(schema),
  });
};
