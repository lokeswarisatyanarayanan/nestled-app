import { useMutation } from '@tanstack/react-query';

import { accountRepository } from '../data/accountRepository';

export function useSendPasswordResetMutation() {
  return useMutation({
    mutationFn: (email: string) => accountRepository.sendPasswordReset(email),
  });
}
