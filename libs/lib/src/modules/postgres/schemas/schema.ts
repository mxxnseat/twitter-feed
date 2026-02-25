import { boolean, integer, pgTable, varchar } from 'drizzle-orm/pg-core';
import { defineRelations, InferInsertModel, sql } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import { timestamps } from './helpers';
import { drizzle } from 'drizzle-orm/node-postgres';

export type DrizzleConnection = ReturnType<
  typeof drizzle<Record<string, never>, TableRelations>
>;
export type TableRelations = typeof relations;
export type TableSchemas = typeof usersTable | typeof usersFollowersTable;

export const usersTable = pgTable(
  'users',
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    username: varchar({ length: 64 }).notNull().unique(),
    email: varchar({ length: 128 }).notNull().unique(),
    sub_id: varchar({ length: 64 }).notNull().unique(),
    is_celebrity: boolean().notNull().default(false),
    ...timestamps,
  },
  (table) => [
    t.index('username_index').on(table.username),
    t.index('email_index').on(table.email),
    t.index('sub_id_index').on(table.sub_id),
  ],
);

export const usersFollowersTable = pgTable(
  'users_followers',
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    user_id: integer()
      .references(() => usersTable.id)
      .notNull(),
    follower_id: integer()
      .references(() => usersTable.id)
      .notNull(),
    ...timestamps,
  },
  (table) => [
    t
      .index('user_id_index')
      .on(table.user_id)
      .where(sql`deleted_at is null`),
    t
      .index('follower_id_index')
      .on(table.follower_id)
      .where(sql`deleted_at is null`),
    t.index('created_at').on(table.created_at),
    t.unique('user_id_follower_id_unique').on(table.user_id, table.follower_id),
  ],
);

export type K = InferInsertModel<typeof usersTable, { override: true }>;

export const relations = defineRelations(
  { users: usersTable, users_followers: usersFollowersTable },
  (rel) => ({
    users_followers: {
      user: rel.one.users({
        from: rel.users_followers.user_id,
        to: rel.users.id,
        alias: 'user',
      }),
      follower: rel.one.users({
        from: rel.users_followers.follower_id,
        to: rel.users.id,
        alias: 'follower',
      }),
    },
  }),
);
