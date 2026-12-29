import { useQuery } from '@tanstack/react-query';

import { moneyEntriesQueryOptions } from './moneyEntriesQueryOptions';
import { monthPlanQueryOptions } from './monthPlanQueryOptions';
import { settlementsQueryOptions } from './settlementsQueryOptions';
import { EMPTY_MONTH_PLAN } from '../domain/monthPlan';

export function useMoneyQueries(familyId: string) {
  const entriesQuery = useQuery(moneyEntriesQueryOptions(familyId));
  const settlementsQuery = useQuery(settlementsQueryOptions(familyId));
  const planQuery = useQuery(monthPlanQueryOptions(familyId));

  return {
    entries: entriesQuery.data ?? [],
    settlements: settlementsQuery.data ?? [],
    budgetPaise: (planQuery.data ?? EMPTY_MONTH_PLAN).budgetPaise,
    parts: (planQuery.data ?? EMPTY_MONTH_PLAN).parts,
    isLoading: entriesQuery.isPending || settlementsQuery.isPending || planQuery.isPending,
    hasFailed:
      (entriesQuery.isError && !entriesQuery.data) ||
      (settlementsQuery.isError && !settlementsQuery.data),
    tryAgain: () => {
      entriesQuery.refetch();
      settlementsQuery.refetch();
      planQuery.refetch();
    },
  };
}
