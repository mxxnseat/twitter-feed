/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-function-type */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import { Injectable } from '@nestjs/common';
import type { Constructor } from '@lib/lib/utils';
import { ModulesContainer, Reflector } from '@nestjs/core';
import { InstanceWrapper } from '@nestjs/core/injector/instance-wrapper';
import { Module } from '@nestjs/core/injector/module';
import { CACHEABLE_TOKEN } from './constants';

export interface InstanceAndMethods {
  instance: Constructor<unknown>;
  methods: Function[];
}

@Injectable()
export class CachebleLocator {
  private readonly reflector = new Reflector();
  constructor(private readonly modulesContainer: ModulesContainer) {}

  public explore(): InstanceAndMethods[] {
    const modules = [...this.modulesContainer.values()];
    return this.flatMap(modules, (wrapper) =>
      this.filterByMetadataKey(wrapper, CACHEABLE_TOKEN),
    );
  }

  private flatMap(
    modules: Module[],
    callback: (instance: Function) => boolean,
  ): InstanceAndMethods[] {
    const instanceAndMethods = modules
      .flatMap((module) =>
        [...module.providers.values()].flatMap((provider) =>
          this.getInstanceMethods(provider),
        ),
      )
      .filter(Boolean) as InstanceAndMethods[];
    return instanceAndMethods
      .map(({ instance, methods }) => {
        return {
          instance,
          methods: methods.filter((method) => !!method && callback(method)),
        };
      })
      .filter(({ methods }) => methods.length > 0);
  }

  private getInstanceMethods(wrapper: InstanceWrapper<any>): {
    instance: any;
    methods: Function[];
  } | null {
    // Prefer the instantiated object (so metadata added by Nest is available),
    // but fall back to the class prototype if the instance has not been created yet.
    const instance = wrapper.instance ?? wrapper.metatype;
    const prototype = wrapper.instance
      ? Object.getPrototypeOf(instance)
      : instance.prototype;

    if (!prototype) return null;
    const methods = new Set<string>();

    // Walk the prototype chain to collect all instance methods.
    let currentProto: any = prototype;
    while (currentProto && currentProto !== Object.prototype) {
      Object.getOwnPropertyNames(currentProto)
        .filter((property) => property !== 'constructor')
        .forEach((property) => {
          const descriptor = Object.getOwnPropertyDescriptor(
            currentProto,
            property,
          );
          if (descriptor?.value && typeof descriptor.value === 'function') {
            methods.add(property);
          }
        });

      currentProto = Object.getPrototypeOf(currentProto);
    }

    const filteredMethods = [...methods]
      .map((methodName) => prototype[methodName])
      .filter((method) => typeof method === 'function');
    return { instance, methods: filteredMethods };
  }

  private filterByMetadataKey(
    methodDefinition: Function,
    metadataKey: string,
  ): boolean {
    const metadata = this.reflector.get(metadataKey, methodDefinition);
    if (!metadata) {
      return false;
    }
    return true;
  }
}
