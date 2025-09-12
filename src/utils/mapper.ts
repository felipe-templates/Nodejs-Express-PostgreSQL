import { plainToInstance } from 'class-transformer';
import { isNullOrUndefined } from './functions.utils';
import { MapperException } from '../core/exceptions/mapper.exception';

export function toInstance<T>(type: { new (): T }, json: Object): T {
  if (isNullOrUndefined(json) || Object.keys(json).length === 0) {
    throw new MapperException('Empty object');
  }
  if (isNullOrUndefined(json)) {
    throw new MapperException('Null or undefined object');
  }
  return plainToInstance(type, json, {
    enableImplicitConversion: true,
    excludeExtraneousValues: true,
    exposeDefaultValues: true,
  });
}
