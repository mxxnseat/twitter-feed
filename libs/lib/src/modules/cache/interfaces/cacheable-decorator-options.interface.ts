export type CacheableKeyFactory = (...args: any[]) => string;

export interface CacheableDecoratorOptions {
  key: string | CacheableKeyFactory;
  ttl?: number;
}
