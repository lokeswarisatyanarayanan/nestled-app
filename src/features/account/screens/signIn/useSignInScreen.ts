import { useState } from 'react';

import { useRouter, type Href } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { haptics } from '@/library/haptics/haptics';

import {
  checkSignInForm,
  fieldErrorFromFailure,
  isFinishedEmail,
  SIGN_IN_MESSAGES,
  type SignInField,
  type SignInFieldError,
  type SignInMode,
} from '../../domain/signInForm';
import { useSendPasswordResetMutation } from '../../query/useSendPasswordResetMutation';
import { useSignInMutation } from '../../query/useSignInMutation';
import { useSignUpMutation } from '../../query/useSignUpMutation';

const START_ROUTE = '/' as Href;
const WELCOME_ROUTE = '/(getting-in)/welcome' as Href;

const COPY = {
  signIn: {
    title: 'One list. No owner.',
    subtitle: 'For two people sharing a kitchen. Both of you can add, change and undo anything.',
    submit: 'Sign in',
    switchMode: 'I am new here',
    passwordHint: 'Your password',
  },
  signUp: {
    title: 'Make your account',
    subtitle: 'Each of you gets your own. You join the same house next.',
    submit: 'Create my account',
    switchMode: 'I already have an account',
    passwordHint: 'At least 8 characters',
  },
} as const;

export function useSignInScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<SignInMode>('signIn');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordIsShown, setPasswordIsShown] = useState(false);
  const [fieldError, setFieldError] = useState<SignInFieldError | null>(null);
  const signInMutation = useSignInMutation();
  const signUpMutation = useSignUpMutation();
  const resetMutation = useSendPasswordResetMutation();

  const fail = (error: SignInFieldError) => {
    haptics.error();
    setFieldError(error);
  };

  const editing = (setValue: (value: string) => void) => (value: string) => {
    setValue(value);
    setFieldError(null);
  };

  const errorFor = (field: SignInField) =>
    fieldError?.field === field ? fieldError.message : null;

  const submit = async () => {
    const formError = checkSignInForm({ mode, name, email, password });
    if (formError) return fail(formError);

    try {
      if (mode === 'signUp') {
        await signUpMutation.mutateAsync({ name: name.trim(), email, password });
      } else {
        await signInMutation.mutateAsync({ email, password });
      }
      haptics.success();
      router.replace(START_ROUTE);
    } catch (error) {
      const failure = fieldErrorFromFailure(error, mode);
      if (failure) return fail(failure);
      showToast.error({ title: SIGN_IN_MESSAGES.couldNotReach, footerButtons: 2 });
    }
  };

  const sendReset = async () => {
    if (!isFinishedEmail(email)) {
      return fail({ field: 'email', message: SIGN_IN_MESSAGES.emailUnfinished });
    }
    try {
      await resetMutation.mutateAsync(email);
    } catch {
      setFieldError(null);
    }
    showToast.info({ title: SIGN_IN_MESSAGES.resetSent, footerButtons: 2 });
  };

  return {
    copy: COPY[mode],
    isSigningUp: mode === 'signUp',
    name,
    email,
    password,
    passwordIsShown,
    nameError: errorFor('name'),
    emailError: errorFor('email'),
    passwordError: errorFor('password'),
    isBusy: signInMutation.isPending || signUpMutation.isPending,
    changeName: editing(setName),
    changeEmail: editing(setEmail),
    changePassword: editing(setPassword),
    togglePasswordIsShown: () => setPasswordIsShown(current => !current),
    switchMode: () => {
      setMode(current => (current === 'signIn' ? 'signUp' : 'signIn'));
      setFieldError(null);
    },
    submit,
    sendReset,
    goBack: () => (router.canGoBack() ? router.back() : router.replace(WELCOME_ROUTE)),
  };
}
