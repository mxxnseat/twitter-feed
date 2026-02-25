import {
  type CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
} from '@nestjs/common';
import { AUTH_GUARD } from '../constants';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(@Inject(AUTH_GUARD) private readonly guard: CanActivate) {}

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    return (await this.guard.canActivate(context)) as boolean;
  }
}
