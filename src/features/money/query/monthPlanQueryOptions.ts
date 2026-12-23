import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { moneyKeys } from './keys';
import { monthPlanRepository } from '../data/monthPlanRepository';
import type { MonthPlan } from '../domain/monthPlan';

export function monthPlanQueryOptions(familyId: string) {
  return liveQueryOptions<MonthPlan>({
    queryKey: moneyKeys.plan(familyId),
    subscribe: (onData, onError) => monthPlanRepository.subscribeToPlan(familyId, onData, onError),
  });
}
