import { UsersModule } from '@lib/lib';
import { Module } from '@nestjs/common';
import { AuthGuard, guardProvider, OryAuthGuard } from './guards';
import { AuthController } from './controllers';
import { AuthService } from './services';
import { Configuration, FrontendApi } from '@ory/client';
import { oryConfig, OryConfig } from 'apps/api-service/src/configs';
import { ORY_CONNECTION } from './constants';
import { DevAuthGuard } from './guards/dev-auth.guard';

@Module({
  imports: [UsersModule],
  controllers: [AuthController],
  providers: [
    AuthGuard,
    OryAuthGuard,
    DevAuthGuard,
    AuthService,
    guardProvider,
    {
      provide: ORY_CONNECTION,
      inject: [oryConfig.KEY],
      useFactory: (config: OryConfig) => {
        return new FrontendApi(
          new Configuration({
            basePath: config.kratos_url,
          }),
        );
      },
    },
  ],
  exports: [ORY_CONNECTION, guardProvider],
})
export class AuthModule {}
