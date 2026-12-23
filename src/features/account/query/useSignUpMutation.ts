import { useMutation } from '@tanstack/react-query';

import { accountRepository } from '../data/accountRepository';
import type { NewAccount } from '../domain/AccountRepository';

export function useSignUpMutation() {
  return useMutation({
    mutationFn: (input: NewAccount) => accountRepository.signUp(input),
  });
}
