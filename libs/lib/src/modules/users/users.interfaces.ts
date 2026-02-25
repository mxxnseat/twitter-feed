import { InferSelectModel } from 'drizzle-orm';
import { usersTable } from '@lib/lib/modules/postgres/schemas/schema';

export type User = InferSelectModel<typeof usersTable>;

export type UserId = User['id'];
