import type { ErrorCode } from './AppError';

export const ERROR_MESSAGES: Record<ErrorCode, string> = {
  NETWORK_ERROR: 'Unable to connect. Please check your internet connection.',
  AUTH_INVALID_CREDENTIALS: 'Invalid email or password. Please try again.',
  AUTH_USER_NOT_FOUND: 'No account found with this email.',
  AUTH_EMAIL_IN_USE: 'This email is already registered.',
  AUTH_WEAK_PASSWORD: 'Password must be at least 6 characters.',
  AUTH_EXPIRED_SESSION: 'Your session has expired. Please sign in again.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  NOT_FOUND: 'The requested resource was not found.',
  PERMISSION_DENIED: 'You do not have permission to perform this action.',
  UNKNOWN_ERROR: 'Something went wrong. Please try again.',
};

export function getErrorMessage(code: ErrorCode): string {
  return ERROR_MESSAGES[code] || ERROR_MESSAGES.UNKNOWN_ERROR;
}
