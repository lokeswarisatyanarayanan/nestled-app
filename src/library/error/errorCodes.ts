import { AppError, type ErrorCode } from './AppError';

export function hasErrorCode(error: unknown, code: ErrorCode): boolean {
  return error instanceof AppError && error.code === code;
}

export function isPermissionDenied(error: unknown): boolean {
  return hasErrorCode(error, 'PERMISSION_DENIED');
}

export function isNetworkError(error: unknown): boolean {
  return hasErrorCode(error, 'NETWORK_ERROR');
}
