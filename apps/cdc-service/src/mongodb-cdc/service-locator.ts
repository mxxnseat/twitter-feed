// thanks https://github.com/nestjs/cqrs/blob/master/src/services/explorer.service.ts

import { Injectable } from '@nestjs/common';
import { ModulesContainer } from '@nestjs/core';
import { InstanceWrapper } from '@nestjs/core/injector/instance-wrapper';
import { Module } from '@nestjs/core/injector/module';
import { MONGODB_STREAM_METADATA } from './constants';
import { WorkerHost } from './worker-host';

@Injectable()
export class MongodbStreamServiceLocator {
  constructor(private readonly modulesContainer: ModulesContainer) {}

  public explore(): InstanceWrapper<WorkerHost<any>>[] {
    const modules = [...this.modulesContainer.values()];
    return this.flatMap<WorkerHost<any>>(modules, (wrapper) =>
      this.filterByMetadataKey(wrapper, MONGODB_STREAM_METADATA),
    );
  }

  private flatMap<T extends object>(
    modules: Module[],
    callback: (instance: InstanceWrapper) => InstanceWrapper<any> | undefined,
  ): InstanceWrapper<T>[] {
    const items = modules
      .map((moduleRef) => [...moduleRef.providers.values()].map(callback))
      .reduce((a, b) => a.concat(b), []);
    return items.filter((item) => !!item) as InstanceWrapper<T>[];
  }

  public filterByMetadataKey(
    wrapper: InstanceWrapper<unknown>,
    metadataKey: string,
  ) {
    if (!wrapper.instance) {
      return;
    }
    const instance = wrapper.instance;
    if (!instance.constructor) {
      return;
    }
    const metadata = Reflect.getMetadata(
      metadataKey,
      instance.constructor,
    ) as unknown;
    if (!metadata) {
      return;
    }
    return wrapper;
  }
}
