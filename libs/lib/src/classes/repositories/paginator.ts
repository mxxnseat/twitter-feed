import { IPaginatorOptions, IPaginatorResult } from './paginator.interface';

// Generic programming
export class Paginator<T extends { id: R }, R extends string | number> {
  private lastId: number | string | undefined;
  constructor(private readonly options: IPaginatorOptions<T, R>) {}

  public async *paginate(
    callback: (options: IPaginatorOptions<T, R>) => Promise<T[]>,
  ): AsyncGenerator<IPaginatorResult<T, R>> {
    while (true) {
      const data = await callback({
        ...this.options,
        lastId: (this.lastId as R) ?? 0,
      });
      if (data.length === 0) {
        break;
      }
      this.lastId = data[data.length - 1].id;
      yield { data, lastId: this.lastId as R };
    }
  }
}
