import { Module, OnApplicationBootstrap } from '@nestjs/common';
import { CachebleLocator } from './cacheble-locator';
import { CacheInterceptor } from './cache.interceptor';
import { CacheService } from './cache.service';

@Module({
  providers: [CachebleLocator, CacheInterceptor, CacheService],
})
export class CacheModule implements OnApplicationBootstrap {
  constructor(
    private readonly cachebleLocator: CachebleLocator,
    private readonly cacheInterceptor: CacheInterceptor,
  ) {}

  public onApplicationBootstrap(): void {
    this.cachebleLocator.explore().forEach(({ instance, methods }) => {
      methods.forEach((method) => {
        const methodName = method.name;
        instance[methodName] = this.cacheInterceptor.intercept(
          instance,
          method as (...args: unknown[]) => unknown,
        );
      });
    });
  }
}
