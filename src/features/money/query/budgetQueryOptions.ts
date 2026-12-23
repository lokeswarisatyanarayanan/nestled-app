import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { moneyKeys } from './keys';
import { budgetRepository } from '../data/budgetRepository';

export function budgetQueryOptions(familyId: string) {
  return liveQueryOptions<number>({
    queryKey: moneyKeys.budget(familyId),
    subscribe: (onData, onError) => budgetRepository.subscribeToBudget(familyId, onData, onError),
  });
}
