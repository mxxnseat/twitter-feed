import { Injectable } from '@nestjs/common';
import { PostgresRepository } from '@lib/lib/classes/repositories';
import { User } from './users.interfaces';
import { InjectTable } from '../postgres/decorators';
import { usersTable as usersTableSchema } from '@lib/lib/modules/postgres/schemas/schema';

@Injectable()
export class UserRepository extends PostgresRepository<User> {
  constructor(@InjectTable('users') usersTable: typeof usersTableSchema) {
    super(usersTable);
  }
}
