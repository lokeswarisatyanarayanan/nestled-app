import { useMutation, useQueryClient } from '@tanstack/react-query';

import { needsSignal } from '@/library/database/needsSignal';

import { accountKeys } from './accountKeys';
import { SIGN_IN_WAIT_MILLISECONDS } from './signInWait';
import { accountRepository } from '../data/accountRepository';
import type { Credentials } from '../domain/AccountRepository';

export function useSignInMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: Credentials) =>
      needsSignal(accountRepository.signIn(input), SIGN_IN_WAIT_MILLISECONDS),
    onSuccess: account => queryClient.setQueryData(accountKeys.current, account),
  });
}
