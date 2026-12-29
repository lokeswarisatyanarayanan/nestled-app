import type { Account } from './Account';

export type StopListening = () => void;

export interface NewAccount {
  name: string;
  email: string;
  password: string;
}

export interface Credentials {
  email: string;
  password: string;
}

export interface AccountRepository {
  subscribeToAccount(
    onData: (account: Account | null) => void,
    onError: (error: Error) => void,
  ): StopListening;
  signUp(newAccount: NewAccount): Promise<Account>;
  signIn(credentials: Credentials): Promise<Account>;
  sendPasswordReset(email: string): Promise<void>;
  signOut(): Promise<void>;
}
