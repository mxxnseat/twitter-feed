import { Module, OnApplicationBootstrap } from '@nestjs/common';
import { MongodbStreamServiceLocator } from './service-locator';

@Module({
  providers: [MongodbStreamServiceLocator],
})
export class MongodbStreamModule implements OnApplicationBootstrap {
  constructor(
    private readonly mongodbStreamServiceLocator: MongodbStreamServiceLocator,
  ) {}

  public async onApplicationBootstrap() {
    await Promise.all(
      this.mongodbStreamServiceLocator
        .explore()
        .map((stream) => stream.instance.register()),
    );
  }
}
