import { RepositoryListOptions } from '../repositories/repository.interface';

export type IPaginatorOptions<
  T extends { id: R },
  R extends string | number,
> = Pick<RepositoryListOptions<T>, 'limit' | 'offset'> & {
  lastId: R;
};

export interface IPaginatorResult<
  T extends { id: R },
  R extends string | number,
> {
  data: T[];
  lastId: R;
}
