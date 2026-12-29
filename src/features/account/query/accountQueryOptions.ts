import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { accountKeys } from './accountKeys';
import { accountRepository } from '../data/accountRepository';
import type { Account } from '../domain/Account';

export function accountQueryOptions() {
  return liveQueryOptions<Account | null>({
    queryKey: accountKeys.current,
    subscribe: accountRepository.subscribeToAccount,
  });
}
