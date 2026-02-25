import { Provider } from '@nestjs/common';
import { AUTH_GUARD } from '../constants';
import {
  FeatureFlagsConfig,
  featureFlagsConfig,
} from 'apps/api-service/src/configs';
import { OryAuthGuard } from './ory-auth.guard';
import { DevAuthGuard } from './dev-auth.guard';

export const guardProvider: Provider = {
  provide: AUTH_GUARD,
  inject: [featureFlagsConfig.KEY, OryAuthGuard, DevAuthGuard],
  useFactory: (
    config: FeatureFlagsConfig,
    oryAuthGuard: OryAuthGuard,
    devAuthGuard: DevAuthGuard,
  ) => {
    if (config.enableDevAuth) {
      return devAuthGuard;
    }
    return oryAuthGuard;
  },
};
