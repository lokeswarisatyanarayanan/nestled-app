import { AppError, type ErrorCode } from '@/library/error/AppError';
import { reportError } from '@/library/error/reportError';

const ERROR_CODES: Record<string, ErrorCode> = {
  'auth/invalid-credential': 'AUTH_INVALID_CREDENTIALS',
  'auth/wrong-password': 'AUTH_INVALID_CREDENTIALS',
  'auth/user-not-found': 'AUTH_INVALID_CREDENTIALS',
  'auth/invalid-login-credentials': 'AUTH_INVALID_CREDENTIALS',
  'auth/user-disabled': 'AUTH_INVALID_CREDENTIALS',
  'auth/invalid-email': 'VALIDATION_ERROR',
  'auth/missing-email': 'VALIDATION_ERROR',
  'auth/missing-password': 'VALIDATION_ERROR',
  'auth/email-already-in-use': 'AUTH_EMAIL_IN_USE',
  'auth/weak-password': 'AUTH_WEAK_PASSWORD',
  'auth/network-request-failed': 'NETWORK_ERROR',
  'auth/too-many-requests': 'NETWORK_ERROR',
  'auth/user-token-expired': 'AUTH_EXPIRED_SESSION',
  'auth/requires-recent-login': 'AUTH_EXPIRED_SESSION',
};

function readCode(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    return String((error as { code: unknown }).code);
  }
  return '';
}

export function toAuthError(error: unknown): AppError {
  const firebaseCode = readCode(error);
  reportError('sign in', error);
  return new AppError({
    code: ERROR_CODES[firebaseCode] ?? 'UNKNOWN_ERROR',
    message: error instanceof Error ? error.message : 'Sign in failed',
    originalError: error,
    context: { firebaseCode },
  });
}

export function isHiddenResetError(error: unknown): boolean {
  return readCode(error) === 'auth/user-not-found';
}
