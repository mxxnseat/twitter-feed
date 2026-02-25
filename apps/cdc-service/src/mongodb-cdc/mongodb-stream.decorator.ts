import { applyDecorators, SetMetadata } from '@nestjs/common';
import {
  MONGODB_STREAM_METADATA,
  MONGODB_STREAM_OPTIONS_METADATA,
} from './constants';
import { MongodbStreamOptions } from './interfaces';

export const MongodbStream = (options: MongodbStreamOptions) => {
  return applyDecorators(
    SetMetadata(MONGODB_STREAM_METADATA, true),
    SetMetadata(MONGODB_STREAM_OPTIONS_METADATA, options),
  );
};
