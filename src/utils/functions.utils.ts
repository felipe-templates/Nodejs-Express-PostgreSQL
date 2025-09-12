export function isNullOrUndefined(value: any) {
  return isUndefined(value) || isNull(value);
}

export function isUndefined(value: undefined) {
  return value === undefined || typeof value == 'undefined';
}

export function isNull(value: null) {
  return value === null;
}
