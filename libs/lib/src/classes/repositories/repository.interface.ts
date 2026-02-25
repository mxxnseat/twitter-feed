export interface IRepository<T> {
  list(...args: any[]): Promise<IListResponse<T>>;
  create(...args: any[]): Promise<T>;
  retrieve(...args: any[]): Promise<T | null>;
  delete(...args: any[]): Promise<T | null>;
}

export interface RepositoryListOptions<T> {
  limit?: number;
  offset?: number;
  orderBy?: (keyof T)[];
  expand?: string[];
}

export type RepositoryListFindOptions<T> = Partial<{
  [K in keyof T]?:
    | {
        gt?: T[K];
        lt?: T[K];
        gte?: T[K];
        lte?: T[K];
        eq?: T[K];
        ne?: T[K];
      }
    | T[K];
}>;

export type OmitDefaultFields<T> = Omit<
  T,
  'id' | 'created_at' | 'updated_at' | 'deleted_at'
>;

export interface IListResponse<T> {
  data: T[];
}
