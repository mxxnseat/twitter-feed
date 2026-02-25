import {
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  BadRequestException,
} from '@nestjs/common';
import { Observable, map } from 'rxjs';
import { SCHEMA_METADATA_KEY } from '../constants';
import { Reflector } from '@nestjs/core';
import { CompiledSchema } from '../decorators/schema.decorator';
import { FastifyRequest } from 'fastify';
import { Value } from '@sinclair/typebox/value';

export class ValidationInterceptor implements NestInterceptor {
  private readonly reflector = new Reflector();
  public intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<any> {
    const schema = this.reflector.get<CompiledSchema>(
      SCHEMA_METADATA_KEY,
      context.getHandler(),
    );

    if (!schema) {
      return next.handle();
    }
    const request = context.switchToHttp().getRequest<FastifyRequest>();
    if (schema.query) {
      const errors = [...schema.query.Errors(request.query)];
      if (errors.length > 0) {
        throw new BadRequestException(errors);
      }
    }
    if (schema.body) {
      const errors = [...schema.body.Errors(request.body)];
      if (errors.length > 0) {
        throw new BadRequestException(errors);
      }
    }

    return next.handle().pipe(
      map((data: unknown) => {
        if (schema.response) {
          const clonedData = Value.Clone(data);
          Value.Clean(schema.response, clonedData);
          return clonedData;
        }
        return data;
      }),
    );
  }
}
