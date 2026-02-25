import { Prop } from '@nestjs/mongoose';
// import { Types } from 'mongoose';

export abstract class BaseModel {
  // Virtual id came from _id
  id: string;

  @Prop()
  created_at: number;

  @Prop()
  updated_at: number;

  @Prop({ type: Number, default: null })
  deleted_at: number | null;
}
