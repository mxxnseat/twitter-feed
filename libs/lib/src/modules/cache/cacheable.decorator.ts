import { type CacheableDecoratorOptions } from './interfaces';
import { applyDecorators, SetMetadata } from '@nestjs/common';
import { CACHEABLE_TOKEN, CACHEABLE_OPTIONS_TOKEN } from './constants';

export const Cacheable = (options: CacheableDecoratorOptions) =>
  applyDecorators(
    SetMetadata(CACHEABLE_TOKEN, true),
    SetMetadata(CACHEABLE_OPTIONS_TOKEN, options),
  );
