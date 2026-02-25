import { Schema } from 'mongoose';
import { MONGODB_STREAM_OPERATIONS } from '../constants';

export type MongodbStreamOperation =
  (typeof MONGODB_STREAM_OPERATIONS)[keyof typeof MONGODB_STREAM_OPERATIONS];

export interface MongodbStreamOptions {
  schema: Schema;
  operations: MongodbStreamOperation[];
}
