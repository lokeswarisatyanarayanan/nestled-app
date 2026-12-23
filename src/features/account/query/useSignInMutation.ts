import { useMutation } from '@tanstack/react-query';

import { accountRepository } from '../data/accountRepository';
import type { Credentials } from '../domain/AccountRepository';

export function useSignInMutation() {
  return useMutation({
    mutationFn: (input: Credentials) => accountRepository.signIn(input),
  });
}
