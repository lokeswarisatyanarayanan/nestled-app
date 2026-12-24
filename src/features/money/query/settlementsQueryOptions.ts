import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { moneyKeys } from './keys';
import { settlementsRepository } from '../data/settlementsRepository';
import type { Settlement } from '../domain/settlement';

export function settlementsQueryOptions(familyId: string) {
  return liveQueryOptions<Settlement[]>({
    queryKey: moneyKeys.settlements(familyId),
    subscribe: (onData, onError) =>
      settlementsRepository.subscribeToSettlements(familyId, onData, onError),
  });
}
