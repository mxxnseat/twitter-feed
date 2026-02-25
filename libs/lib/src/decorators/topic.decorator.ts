import { applyDecorators, SetMetadata } from '@nestjs/common';
import { TOPIC_METADATA } from '../constants';

export const Topic = (topic: string) => {
  return applyDecorators(SetMetadata(TOPIC_METADATA, topic));
};
