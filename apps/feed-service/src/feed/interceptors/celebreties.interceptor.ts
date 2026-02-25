import { UsersService } from '@lib/lib';
import { PostCreatedEvent } from '@lib/lib/events/posts';
import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, of } from 'rxjs';

@Injectable()
export class CelebretiesInterceptor implements NestInterceptor {
  constructor(private readonly usersService: UsersService) {}

  public async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const data = context.switchToRpc().getData<PostCreatedEvent>();
    const user = await this.usersService.retrieve(
      data.payload.author as number,
    );
    if (!user || user.is_celebrity) {
      return of(null);
    }

    return next.handle();
  }
}
