import { Inject } from '@nestjs/common';
import { POSTGRES_TABLE_TOKEN_FACTORY } from '../constants';

export const InjectTable = (name: string) =>
  Inject(POSTGRES_TABLE_TOKEN_FACTORY(name));
