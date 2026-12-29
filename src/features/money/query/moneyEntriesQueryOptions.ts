import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { moneyKeys } from './keys';
import { moneyEntriesRepository } from '../data/moneyEntriesRepository';
import type { MoneyEntry } from '../domain/moneyEntry';

export function moneyEntriesQueryOptions(familyId: string) {
  return liveQueryOptions<MoneyEntry[]>({
    queryKey: moneyKeys.entries(familyId),
    subscribe: (onData, onError) =>
      moneyEntriesRepository.subscribeToEntries(familyId, onData, onError),
  });
}
