import { Logger, OnModuleDestroy } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { ChangeStream, ChangeStreamDocument, Document } from 'mongodb';
import mongoose, { Connection, Model, Schema } from 'mongoose';
import { MongodbStreamOptions } from './interfaces';
import {
  MONGODB_STREAM_CDC_COLLECTION,
  MONGODB_STREAM_OPTIONS_METADATA,
} from './constants';
import { ProcessPayload } from './process-payload';
import { DateTime } from 'luxon';
import { BaseModel, retry } from '@lib/lib';

export abstract class WorkerHost<T extends BaseModel>
  implements OnModuleDestroy
{
  private readonly model: Model<T>;
  private readonly schema: Schema;
  private watchStream: ChangeStream<T> | null = null;
  private readonly logger = new Logger(this.constructor.name);

  @InjectConnection()
  private readonly connection: Connection;

  public abstract process(data: ProcessPayload<T>): Promise<void> | void;

  public async register(): Promise<void> {
    const { schema, operations } = this.getStreamOptions();
    const collection = schema.get('collection') as string;
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    this.schema = schema;
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    this.model = mongoose.model(collection, schema);
    const constructorName = this.constructor.name;
    if (this.watchStream) {
      this.logger.warn({
        msg: `${constructorName} is already registered`,
      });
      return;
    }
    const resumeToken = await this.retrieveResumeCDCToken();
    if (resumeToken) {
      this.logger.log({
        msg: `${constructorName} resuming from token`,
        token: resumeToken,
      });
    }
    this.watchStream = this.connection
      .collection<T>(collection)
      .watch([{ $match: { operationType: { $in: operations } } }], {
        resumeAfter: resumeToken,
        fullDocument: 'updateLookup',
      });

    this.watchStream.on('change', (doc) => {
      void retry(() => this.handleChange(doc), { attempts: 3, delay: 1000 });
    });
    this.watchStream.on('error', (e) => this.logger.error(e));
    this.watchStream.on('close', () =>
      this.logger.warn({ msg: 'change stream closed' }),
    );
    this.watchStream.on('end', () => this.logger.warn('change stream ended'));
    this.logger.log({
      msg: `${constructorName} registered with collection ${collection}`,
    });
  }

  public async onModuleDestroy() {
    if (!this.watchStream) {
      return;
    }
    await this.watchStream.close();
    this.watchStream = null;
    this.logger.log({
      msg: `${this.constructor.name} unregistered`,
    });
  }

  private async handleChange(doc: ChangeStreamDocument<T>): Promise<void> {
    const processPayload = new ProcessPayload(this.model, doc);
    try {
      this.logger.log({
        msg: `Processing document`,
      });
      await this.process(processPayload);
      await this.updateCdcToken(doc._id as mongoose.Schema.Types.ObjectId);
    } catch (error: unknown) {
      this.logger.error({
        msg: `Error processing document`,
        error: error,
      });
      throw error;
    }
  }

  private getStreamOptions(): MongodbStreamOptions {
    return Reflect.getMetadata(
      MONGODB_STREAM_OPTIONS_METADATA,
      this.constructor,
    ) as MongodbStreamOptions;
  }

  private async retrieveResumeCDCToken(): Promise<
    mongoose.Schema.Types.ObjectId | undefined
  > {
    const collection = this.schema.get('collection');
    const cdcToken = await this.connection
      .collection(MONGODB_STREAM_CDC_COLLECTION)
      .findOne({
        collection: collection,
      });
    if (!cdcToken) {
      return;
    }
    return cdcToken.token as mongoose.Schema.Types.ObjectId;
  }

  private async updateCdcToken(
    token: mongoose.Schema.Types.ObjectId,
  ): Promise<void> {
    const collection = this.schema.get('collection');
    await this.connection
      .collection(MONGODB_STREAM_CDC_COLLECTION)
      .updateOne(
        { collection: collection },
        { $set: { token, updated_at: DateTime.now().toUnixInteger() } },
        { upsert: true },
      );
  }
}
