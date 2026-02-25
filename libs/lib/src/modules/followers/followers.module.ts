import { Module } from '@nestjs/common';
import { FollowersService } from './followers.service';
import { FollowersRepository } from './followers.repository';
import { PostgresModule } from '../postgres/postgres.module';
import { usersFollowersTable } from '../postgres/schemas/schema';

@Module({
  imports: [
    PostgresModule.registerTable({
      name: 'users_followers',
      table: usersFollowersTable,
    }),
  ],
  providers: [FollowersService, FollowersRepository],
  exports: [FollowersService],
})
export class FollowersModule {}
