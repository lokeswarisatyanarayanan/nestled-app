import { useMutation } from '@tanstack/react-query';

import { needsSignal } from '@/library/database/needsSignal';

import { SIGN_IN_WAIT_MILLISECONDS } from './signInWait';
import { accountRepository } from '../data/accountRepository';
import type { NewAccount } from '../domain/AccountRepository';

export function useSignUpMutation() {
  return useMutation({
    mutationFn: (input: NewAccount) =>
      needsSignal(accountRepository.signUp(input), SIGN_IN_WAIT_MILLISECONDS),
  });
}
