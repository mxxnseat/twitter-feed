import { IListResponse } from './repository.interface';

export const buildListResponse = <T>(data: T[]): IListResponse<T> => {
  return {
    data,
  };
};
