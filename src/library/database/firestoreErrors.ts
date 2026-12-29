import { AppError, type ErrorCode } from '@/library/error/AppError';
import { reportError } from '@/library/error/reportError';

const ERROR_CODES: Record<string, ErrorCode> = {
  'firestore/permission-denied': 'PERMISSION_DENIED',
  'firestore/unauthenticated': 'PERMISSION_DENIED',
  'firestore/unavailable': 'NETWORK_ERROR',
  'firestore/deadline-exceeded': 'NETWORK_ERROR',
  'firestore/not-found': 'NOT_FOUND',
};

function readCode(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    return String((error as { code: unknown }).code);
  }
  return '';
}

export function toDatabaseError(error: unknown): AppError {
  if (error instanceof AppError) return error;
  reportError('database', error);

  const firestoreCode = readCode(error);
  return new AppError({
    code: ERROR_CODES[firestoreCode] ?? 'UNKNOWN_ERROR',
    message: error instanceof Error ? error.message : 'The database could not do that',
    originalError: error,
    context: { firestoreCode },
  });
}
