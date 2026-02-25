import { Module } from '@nestjs/common';
import { UserRepository } from './users.repository';
import { UsersService } from './users.service';
import { PostgresModule } from '../postgres/postgres.module';
import { usersTable } from '@lib/lib/modules/postgres/schemas/schema';

@Module({
  imports: [PostgresModule.registerTable({ name: 'users', table: usersTable })],
  providers: [UsersService, UserRepository],
  exports: [UsersService],
})
export class UsersModule {}
