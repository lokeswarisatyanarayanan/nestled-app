import { useQuery } from '@tanstack/react-query';

import { currentSettlementQueryOptions } from './currentSettlementQueryOptions';
import { moneyEntriesQueryOptions } from './moneyEntriesQueryOptions';
import { monthPlanQueryOptions } from './monthPlanQueryOptions';
import { EMPTY_MONTH_PLAN } from '../domain/monthPlan';

export function useMoneyQueries(familyId: string) {
  const entriesQuery = useQuery(moneyEntriesQueryOptions(familyId));
  const settlementQuery = useQuery(currentSettlementQueryOptions(familyId));
  const planQuery = useQuery(monthPlanQueryOptions(familyId));

  return {
    entries: entriesQuery.data ?? [],
    settlement: settlementQuery.data ?? null,
    budgetPaise: (planQuery.data ?? EMPTY_MONTH_PLAN).budgetPaise,
    parts: (planQuery.data ?? EMPTY_MONTH_PLAN).parts,
    isLoading: entriesQuery.isPending || settlementQuery.isPending || planQuery.isPending,
    hasFailed:
      (entriesQuery.isError && !entriesQuery.data) ||
      (settlementQuery.isError && settlementQuery.data === undefined),
    tryAgain: () => {
      entriesQuery.refetch();
      settlementQuery.refetch();
      planQuery.refetch();
    },
  };
}
