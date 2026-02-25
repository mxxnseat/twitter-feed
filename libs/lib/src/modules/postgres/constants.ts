export const POSTGRES_CONNECTION = '__postgres_connection__';
export const POSTGRES_TABLE_TOKEN_FACTORY = (name: string): string =>
  `__postgres_table_${name}__`;
