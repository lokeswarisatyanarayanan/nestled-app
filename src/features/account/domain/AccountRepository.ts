import type { Account } from './Account';

export type StopListening = () => void;

export interface AccountRepository {
  subscribeToAccount(
    onData: (account: Account | null) => void,
    onError: (error: Error) => void,
  ): StopListening;
}
