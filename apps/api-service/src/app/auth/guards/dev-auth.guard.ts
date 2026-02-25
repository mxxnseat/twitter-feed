import { UsersService } from '@lib/lib';
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { FastifyRequest } from 'fastify';

@Injectable()
export class DevAuthGuard implements CanActivate {
  private readonly headerName = 'x-dev-user-id';

  constructor(private readonly userService: UsersService) {}

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<FastifyRequest>();
    const headers = req.headers as Record<string, any>;
    if (!headers[this.headerName]) {
      throw new UnauthorizedException();
    }
    const userId = +headers[this.headerName];
    if (!Number.isInteger(userId)) {
      throw new UnauthorizedException();
    }
    const user = await this.userService.retrieve(userId);
    if (!user) {
      throw new UnauthorizedException();
    }
    req['user'] = user.id;
    return true;
  }
}
