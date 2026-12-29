import { authClient } from '@/library/auth/authClient';
import type { AuthUser } from '@/library/auth/authTypes';

import type { Account } from '../domain/Account';
import type { AccountRepository } from '../domain/AccountRepository';

function toAccount(user: AuthUser): Account {
  return { userId: user.id, email: user.email, name: user.name };
}

export const accountRepository: AccountRepository = {
  subscribeToAccount(onData, onError) {
    return authClient.subscribeToUser(user => onData(user ? toAccount(user) : null), onError);
  },

  async signUp(newAccount) {
    return toAccount(await authClient.signUp(newAccount));
  },

  async signIn(credentials) {
    return toAccount(await authClient.signIn(credentials));
  },

  sendPasswordReset(email) {
    return authClient.sendPasswordReset(email);
  },

  signOut() {
    return authClient.signOut();
  },
};
