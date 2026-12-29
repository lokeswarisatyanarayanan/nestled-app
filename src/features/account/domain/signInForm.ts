import { AppError } from '@/library/error/AppError';

export type SignInMode = 'signIn' | 'signUp';

export type SignInField = 'name' | 'email' | 'password';

export interface SignInForm {
  mode: SignInMode;
  name: string;
  email: string;
  password: string;
}

export interface SignInFieldError {
  field: SignInField;
  message: string;
}

export const MINIMUM_PASSWORD_LENGTH = 8;

const FINISHED_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const SIGN_IN_MESSAGES = {
  nameMissing: 'Say what the other person calls you.',
  emailUnfinished: 'That email looks unfinished. Check the part after the @.',
  passwordTooShort: 'Make it at least 8 characters.',
  passwordTooShortToSignIn: 'That email and password do not match. Try again, or reset it.',
  credentialsDoNotMatch: 'That email and password do not match. Try again, or reset it.',
  emailCannotBeUsed: 'That email cannot be used for a new account. Try signing in.',
  resetSent: 'If that email has an account, a reset link is on its way',
  couldNotReach: 'Could not reach Nestled. Check your signal and try again.',
} as const;

export function isFinishedEmail(email: string): boolean {
  return FINISHED_EMAIL.test(email.trim());
}

export function checkSignInForm(form: SignInForm): SignInFieldError | null {
  if (form.mode === 'signUp' && form.name.trim() === '') {
    return { field: 'name', message: SIGN_IN_MESSAGES.nameMissing };
  }
  if (!isFinishedEmail(form.email)) {
    return { field: 'email', message: SIGN_IN_MESSAGES.emailUnfinished };
  }
  if (form.password.length < MINIMUM_PASSWORD_LENGTH) {
    return {
      field: 'password',
      message:
        form.mode === 'signUp'
          ? SIGN_IN_MESSAGES.passwordTooShort
          : SIGN_IN_MESSAGES.passwordTooShortToSignIn,
    };
  }
  return null;
}

export function fieldErrorFromFailure(error: unknown, mode: SignInMode): SignInFieldError | null {
  const { code } = AppError.fromUnknown(error);

  if (code === 'AUTH_EMAIL_IN_USE') {
    return { field: 'email', message: SIGN_IN_MESSAGES.emailCannotBeUsed };
  }
  if (code === 'AUTH_WEAK_PASSWORD') {
    return { field: 'password', message: SIGN_IN_MESSAGES.passwordTooShort };
  }
  if (code === 'VALIDATION_ERROR') {
    return { field: 'email', message: SIGN_IN_MESSAGES.emailUnfinished };
  }
  if (code === 'AUTH_INVALID_CREDENTIALS' || code === 'AUTH_USER_NOT_FOUND') {
    return mode === 'signIn'
      ? { field: 'password', message: SIGN_IN_MESSAGES.credentialsDoNotMatch }
      : { field: 'email', message: SIGN_IN_MESSAGES.emailCannotBeUsed };
  }
  return null;
}
