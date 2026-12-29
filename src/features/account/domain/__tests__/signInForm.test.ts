import { AppError } from '@/library/error/AppError';

import {
  checkSignInForm,
  fieldErrorFromFailure,
  SIGN_IN_MESSAGES,
  type SignInForm,
} from '../signInForm';

const SIGN_IN: SignInForm = {
  mode: 'signIn',
  name: '',
  email: 'mara@example.com',
  password: 'coffeebeans',
};

const SIGN_UP: SignInForm = { ...SIGN_IN, mode: 'signUp', name: 'Dev' };

describe('checkSignInForm', () => {
  it('lets a finished form through', () => {
    expect(checkSignInForm(SIGN_IN)).toBeNull();
    expect(checkSignInForm(SIGN_UP)).toBeNull();
  });

  it('points at an unfinished email first', () => {
    expect(checkSignInForm({ ...SIGN_IN, email: 'mara@example', password: '' })).toEqual({
      field: 'email',
      message: SIGN_IN_MESSAGES.emailUnfinished,
    });
  });

  it('asks a new person for a name and a long enough password', () => {
    expect(checkSignInForm({ ...SIGN_UP, name: '  ' })?.field).toBe('name');
    expect(checkSignInForm({ ...SIGN_UP, password: 'short' })).toEqual({
      field: 'password',
      message: SIGN_IN_MESSAGES.passwordTooShort,
    });
  });

  it('does not say why a short password fails when signing in', () => {
    expect(checkSignInForm({ ...SIGN_IN, password: 'short' })?.message).toBe(
      SIGN_IN_MESSAGES.credentialsDoNotMatch,
    );
  });
});

describe('fieldErrorFromFailure', () => {
  const failure = (code: AppError['code']) => new AppError({ code, message: 'internal' });

  it('gives the same answer for a wrong password and an unknown email', () => {
    const wrongPassword = fieldErrorFromFailure(failure('AUTH_INVALID_CREDENTIALS'), 'signIn');
    const unknownEmail = fieldErrorFromFailure(failure('AUTH_USER_NOT_FOUND'), 'signIn');

    expect(wrongPassword).toEqual(unknownEmail);
    expect(wrongPassword?.field).toBe('password');
  });

  it('marks the email when a new account cannot use it', () => {
    expect(fieldErrorFromFailure(failure('AUTH_EMAIL_IN_USE'), 'signUp')?.field).toBe('email');
  });

  it('leaves network trouble to a toast', () => {
    expect(fieldErrorFromFailure(failure('NETWORK_ERROR'), 'signIn')).toBeNull();
  });
});
