import { useQuery } from '@tanstack/react-query';

import { budgetQueryOptions } from './budgetQueryOptions';
import { currentSettlementQueryOptions } from './currentSettlementQueryOptions';
import { moneyEntriesQueryOptions } from './moneyEntriesQueryOptions';
import { DEFAULT_MONTHLY_BUDGET_PAISE } from '../data/budgetRepository';

export function useMoneyQueries(familyId: string) {
  const entriesQuery = useQuery(moneyEntriesQueryOptions(familyId));
  const settlementQuery = useQuery(currentSettlementQueryOptions(familyId));
  const budgetQuery = useQuery(budgetQueryOptions(familyId));

  return {
    entries: entriesQuery.data ?? [],
    settlement: settlementQuery.data ?? null,
    budgetPaise: budgetQuery.data ?? DEFAULT_MONTHLY_BUDGET_PAISE,
    isLoading: entriesQuery.isPending || settlementQuery.isPending || budgetQuery.isPending,
    hasFailed:
      (entriesQuery.isError && !entriesQuery.data) ||
      (settlementQuery.isError && settlementQuery.data === undefined),
    tryAgain: () => {
      entriesQuery.refetch();
      settlementQuery.refetch();
      budgetQuery.refetch();
    },
  };
}
