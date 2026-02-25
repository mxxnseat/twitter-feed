import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from '../services/auth.service';
import {
  authCallbackRegistrationBodySchema,
  type AuthCallbackRegistrationBody,
} from '../schemas/auth.schema';
import { Schema } from 'apps/api-service/src/common/decorators';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('callback/registration')
  @Schema({
    body: authCallbackRegistrationBodySchema,
  })
  public async handleUserRegistration(
    @Body() body: AuthCallbackRegistrationBody,
  ): Promise<boolean> {
    // need to handle situation when this call is failing - fallback, retries
    await this.authService.register(body);
    return true;
  }
}
