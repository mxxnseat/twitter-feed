import { UsersService } from '@lib/lib';
import { Injectable } from '@nestjs/common';
import { AuthCallbackRegistrationBody } from '../schemas/auth.schema';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  public async register(payload: AuthCallbackRegistrationBody) {
    const username = payload.traits.email.split('@')[0];
    await this.usersService.create({
      email: payload.traits.email,
      username,
      sub_id: payload.userId,
      is_celebrity: false,
    });
    return true;
  }
}
