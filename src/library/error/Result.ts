import { AppError } from './AppError';

export type Result<T, E = AppError> = Success<T> | Failure<E>;

export interface Success<T> {
  success: true;
  data: T;
}

export interface Failure<E = AppError> {
  success: false;
  error: E;
}

export function success<T>(data: T): Success<T> {
  return { success: true, data };
}

export function failure<E = AppError>(error: E): Failure<E> {
  return { success: false, error };
}

export function isSuccess<T, E>(result: Result<T, E>): result is Success<T> {
  return result.success === true;
}

export function isFailure<T, E>(result: Result<T, E>): result is Failure<E> {
  return result.success === false;
}

export async function tryCatch<T>(
  fn: () => Promise<T>,
  errorTransform?: (error: unknown) => AppError,
): Promise<Result<T>> {
  try {
    const data = await fn();
    return success(data);
  } catch (error) {
    const appError = errorTransform ? errorTransform(error) : AppError.fromUnknown(error);
    return failure(appError);
  }
}
