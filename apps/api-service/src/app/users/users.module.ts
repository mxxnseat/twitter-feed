import { Module } from '@nestjs/common';
import { UsersModule as UsersModuleLib } from '@lib/lib/modules/users';

@Module({
  imports: [UsersModuleLib],
})
export class UsersModule {}
