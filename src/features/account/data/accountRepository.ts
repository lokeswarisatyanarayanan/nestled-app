import { authClient } from '@/library/auth/authClient';

import type { AccountRepository } from '../domain/AccountRepository';

export const accountRepository: AccountRepository = {
  subscribeToAccount(onData, onError) {
    return authClient.subscribeToUser(
      user => onData(user ? { userId: user.id, email: user.email, name: user.name } : null),
      onError,
    );
  },
};
