import { ChangeStreamDocument, Document } from 'mongodb';
import { MongodbStreamOperation } from './interfaces';
import { MONGODB_STREAM_OPERATIONS } from './constants';
import { BaseModel } from '@lib/lib';
import { Model } from 'mongoose';

export class ProcessPayload<T extends BaseModel> {
  public payload: T;
  public operationType: MongodbStreamOperation;

  constructor(model: Model<T>, changeStreamDocument: ChangeStreamDocument<T>) {
    this.buildPayload(model, changeStreamDocument);
  }

  private buildPayload(
    model: Model<T>,
    changeStreamDocument: ChangeStreamDocument<T>,
  ): void {
    this.operationType =
      changeStreamDocument.operationType as MongodbStreamOperation;

    if (
      changeStreamDocument.operationType === MONGODB_STREAM_OPERATIONS.UPDATE ||
      changeStreamDocument.operationType === MONGODB_STREAM_OPERATIONS.INSERT
    ) {
      if (changeStreamDocument.fullDocument) {
        this.payload = new model(changeStreamDocument.fullDocument).toJSON<T>();
      }
    }
  }
}
