import { OnWorkerEvent, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';

export abstract class LoggerProcessor extends WorkerHost {
  protected readonly logger = new Logger(this.constructor.name);

  @OnWorkerEvent('active')
  public async onActive(job: Job<unknown>): Promise<void> {
    this.logger.log({ msg: `Processing job ${job.id}`, data: job.data });
  }

  @OnWorkerEvent('completed')
  public async onCompleted(job: Job<unknown>): Promise<void> {
    this.logger.log({ msg: `Job ${job.id} completed` });
  }

  @OnWorkerEvent('failed')
  public async onFailed(job: Job<unknown>, error: Error): Promise<void> {
    this.logger.log({ msg: `Job ${job.id} failed`, error: error.message });
  }
}
