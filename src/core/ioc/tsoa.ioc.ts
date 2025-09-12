import { container as tsyringeContainer } from 'tsyringe';
import type { ServiceIdentifier } from 'tsoa';
import type { DependencyContainer, InjectionToken } from 'tsyringe';

class TsyringeAdapter {
  private container: DependencyContainer;

  constructor(container: DependencyContainer) {
    this.container = container;
  }

  public get<T>(identifier: ServiceIdentifier<T>): T {
    return this.container.resolve(identifier as InjectionToken<T>);
  }
}

const iocContainer = new TsyringeAdapter(tsyringeContainer);

export { iocContainer };
