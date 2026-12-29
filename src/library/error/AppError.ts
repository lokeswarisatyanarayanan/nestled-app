export type ErrorCode =
  | 'NETWORK_ERROR'
  | 'AUTH_INVALID_CREDENTIALS'
  | 'AUTH_USER_NOT_FOUND'
  | 'AUTH_EMAIL_IN_USE'
  | 'AUTH_WEAK_PASSWORD'
  | 'AUTH_EXPIRED_SESSION'
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND'
  | 'PERMISSION_DENIED'
  | 'UNKNOWN_ERROR';

export interface AppErrorOptions {
  code: ErrorCode;
  message: string;
  originalError?: unknown;
  context?: Record<string, unknown>;
}

export class AppError extends Error {
  readonly code: ErrorCode;
  readonly originalError?: unknown;
  readonly context?: Record<string, unknown>;
  readonly timestamp: Date;

  constructor(options: AppErrorOptions) {
    super(options.message);
    this.name = 'AppError';
    this.code = options.code;
    this.originalError = options.originalError;
    this.context = options.context;
    this.timestamp = new Date();

    Object.setPrototypeOf(this, AppError.prototype);
  }

  static fromUnknown(error: unknown, fallbackCode: ErrorCode = 'UNKNOWN_ERROR'): AppError {
    if (error instanceof AppError) {
      return error;
    }

    if (error instanceof Error) {
      return new AppError({
        code: fallbackCode,
        message: error.message,
        originalError: error,
      });
    }

    return new AppError({
      code: fallbackCode,
      message: typeof error === 'string' ? error : 'An unexpected error occurred',
      originalError: error,
    });
  }

  toJSON() {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      timestamp: this.timestamp.toISOString(),
      context: this.context,
    };
  }
}
