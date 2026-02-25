import { Module } from '@nestjs/common';

@Module({
  providers: [
    { provide: APP_INTERCEPTOR, useClass: ClassSerializerInterceptor },
  ],
  exports: [],
})
export class CoreModule {}
