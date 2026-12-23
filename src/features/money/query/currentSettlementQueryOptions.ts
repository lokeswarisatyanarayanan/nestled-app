import { liveQueryOptions } from '@/library/query/liveQueryOptions';
import { monthKeyOf } from '@/library/time/formatTime';

import { moneyKeys } from './keys';
import { settlementsRepository } from '../data/settlementsRepository';
import type { Settlement } from '../domain/settlement';

export function currentSettlementQueryOptions(familyId: string) {
  const month = monthKeyOf(new Date());

  return liveQueryOptions<Settlement | null>({
    queryKey: moneyKeys.settlement(familyId, month),
    subscribe: (onData, onError) =>
      settlementsRepository.subscribeToSettlement(familyId, month, onData, onError),
  });
}
