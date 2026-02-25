import { InferSelectModel } from 'drizzle-orm';
import { usersFollowersTable } from '../postgres/schemas/schema';

export type UsersFollowers = InferSelectModel<typeof usersFollowersTable>;
