import { AppError } from '@/library/error/AppError';

import { isServerTime, type DocumentData } from './databaseTypes';

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === 'object' && value !== null && !Array.isArray(value) && !(value instanceof Date)
  );
}

export function copyValue<Value>(value: Value): Value {
  if (value instanceof Date) return new Date(value.getTime()) as Value;
  if (Array.isArray(value)) return value.map(copyValue) as Value;
  if (isPlainObject(value)) {
    const copy: Record<string, unknown> = {};
    Object.keys(value).forEach(key => {
      copy[key] = copyValue(value[key]);
    });
    return copy as Value;
  }
  return value;
}

function findUndefinedPath(value: unknown, path: string): string | null {
  if (value === undefined) return path;
  if (Array.isArray(value)) {
    for (let index = 0; index < value.length; index += 1) {
      const found = findUndefinedPath(value[index], `${path}[${index}]`);
      if (found) return found;
    }
    return null;
  }
  if (isPlainObject(value)) {
    for (const key of Object.keys(value)) {
      const found = findUndefinedPath(value[key], path ? `${path}.${key}` : key);
      if (found) return found;
    }
  }
  return null;
}

export function replaceServerTimes<Value>(value: Value, replacement: unknown): Value {
  if (isServerTime(value)) return replacement as Value;
  if (Array.isArray(value)) {
    return value.map(item => replaceServerTimes(item, replacement)) as Value;
  }
  if (isPlainObject(value)) {
    const replaced: Record<string, unknown> = {};
    Object.keys(value).forEach(key => {
      replaced[key] = replaceServerTimes(value[key], replacement);
    });
    return replaced as Value;
  }
  return value;
}

export function assertNoUndefinedValues(collection: string, id: string, data: DocumentData): void {
  const undefinedPath = findUndefinedPath(data, '');
  if (undefinedPath === null) return;

  throw new AppError({
    code: 'VALIDATION_ERROR',
    message: `Cannot write undefined to ${collection}/${id} at "${undefinedPath}"`,
  });
}
