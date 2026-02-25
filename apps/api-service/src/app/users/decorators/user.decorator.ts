import { UserId } from '@lib/lib';
import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { FastifyRequest } from 'fastify';

export const User = createParamDecorator(
  (_: unknown, ctx: ExecutionContext): UserId | null => {
    const request = ctx.switchToHttp().getRequest<FastifyRequest>();
    const user = request['user'] as string | undefined;
    if (!user) {
      return null;
    }
    return Number(user);
  },
);
