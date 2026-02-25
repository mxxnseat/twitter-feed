import { applyDecorators, SetMetadata } from '@nestjs/common';
import { type TSchema } from '@sinclair/typebox';
import { SCHEMA_METADATA_KEY } from '../constants';
import { TypeCompiler, TypeCheck } from '@sinclair/typebox/compiler';

export interface SchemaOptions {
  query?: TSchema;
  body?: TSchema;
  response?: TSchema;
}

export interface CompiledSchema {
  query?: TypeCheck<TSchema>;
  body?: TypeCheck<TSchema>;
  // Because we use Value.Clean to clean the data, we need to pass the original schema
  response?: TSchema;
}

export const Schema = (options: SchemaOptions) => {
  const schema: CompiledSchema = {};
  if (options.query) {
    schema.query = TypeCompiler.Compile<TSchema>(options.query);
  }
  if (options.body) {
    schema.body = TypeCompiler.Compile<TSchema>(options.body);
  }
  if (options.response) {
    schema.response = options.response;
  }
  return applyDecorators(SetMetadata(SCHEMA_METADATA_KEY, schema));
};
