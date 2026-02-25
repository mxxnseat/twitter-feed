import { UsersService } from '@lib/lib';
import { type FrontendApi } from '@ory/client';
import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { FastifyRequest } from 'fastify';
import { ORY_CONNECTION } from '../constants';

@Injectable()
export class OryAuthGuard implements CanActivate {
  constructor(
    @Inject(ORY_CONNECTION) private readonly ory: FrontendApi,
    private readonly userService: UsersService,
  ) {}

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    try {
      const req = context.switchToHttp().getRequest<FastifyRequest>();
      const { data: session } = await this.ory.toSession({
        cookie: req.headers.cookie,
      });
      if (!session || !session.identity) {
        throw new UnauthorizedException();
      }
      const subId = session.identity.id;
      const user = await this.userService.retrieveBySubId(subId);
      if (!user) {
        throw new UnauthorizedException();
      }
      req['user'] = user.id;
      return true;
    } catch (error) {
      console.error(error);
      throw new UnauthorizedException();
    }
  }
}
