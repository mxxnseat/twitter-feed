import { Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { CACHEABLE_OPTIONS_TOKEN } from './constants';
import { type CacheableDecoratorOptions } from './interfaces';
import type { Constructor } from '@lib/lib/utils';
import { CacheService } from './cache.service';

@Injectable()
export class CacheInterceptor {
  private readonly reflector = new Reflector();
  constructor(private readonly cacheService: CacheService) {}

  public intercept(
    methodInstance: Constructor<unknown>,
    method: (...args: unknown[]) => unknown,
  ): (...args: unknown[]) => Promise<unknown> {
    const options = this.getOptions(method);
    const instanceMethod = method.bind(methodInstance) as (
      ...args: unknown[]
    ) => Promise<unknown>;
    return async (...args: unknown[]) => {
      const key = this.resolveCacheKey(options, ...args);
      const cachedValue = await this.cacheService.get<unknown>(key);
      if (cachedValue) {
        return cachedValue;
      }
      const result = await instanceMethod(...args);
      await this.cacheService.set(key, result, options.ttl);
      return result;
    };
  }

  private getOptions(
    method: (...args: unknown[]) => unknown,
  ): CacheableDecoratorOptions {
    return this.reflector.get<CacheableDecoratorOptions>(
      CACHEABLE_OPTIONS_TOKEN,
      method,
    );
  }

  private resolveCacheKey(
    { key }: CacheableDecoratorOptions,
    ...args: unknown[]
  ): string {
    if (typeof key === 'function') {
      return key(...args);
    }
    return key;
  }
}
