import { Types } from 'mongoose';
import { SchemaFactory } from '@nestjs/mongoose';
import { Type } from '@nestjs/common';

export const prepareSchema = <T>(model: Type<T>) => {
  const schema = SchemaFactory.createForClass(model);

  schema.virtual('id').get(function (this: { _id: Types.ObjectId }) {
    return this._id.toString();
  });

  schema.set('toJSON', {
    virtuals: true,
    versionKey: false,
    transform: (_doc, ret) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { _id, ...result } = ret;
      return result;
    },
  });
  return schema;
};
