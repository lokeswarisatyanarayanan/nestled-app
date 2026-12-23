import { useQuery } from '@tanstack/react-query';

import {
  activeTripQueryOptions,
  countRunningOut,
  countToGet,
  kitchenItemsQueryOptions,
  listItemsQueryOptions,
} from '@/features/groceries';
import {
  balanceFor,
  currentSettlementQueryOptions,
  moneyEntriesQueryOptions,
} from '@/features/money';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';

export function useBoardGlance() {
  const { familyId, userId } = useCurrentSession();
  const people = usePeople();
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const kitchenQuery = useQuery(kitchenItemsQueryOptions(familyId));
  const tripQuery = useQuery(activeTripQueryOptions(familyId));
  const entriesQuery = useQuery(moneyEntriesQueryOptions(familyId));
  const settlementQuery = useQuery(currentSettlementQueryOptions(familyId));
  const queries = [listQuery, kitchenQuery, entriesQuery, settlementQuery];
  const trip = tripQuery.data ?? null;
  const settlement = settlementQuery.data ?? null;
  const otherIsShopping = trip !== null && !people.isMe(trip.shopperId);

  return {
    isLoading: queries.some(query => query.isPending),
    hasFailed: queries.some(query => query.isError),
    tryAgain: () => queries.forEach(query => void query.refetch()),
    toGet: countToGet(listQuery.data ?? []),
    runningOut: countRunningOut(kitchenQuery.data ?? []),
    shopperName: otherIsShopping ? people.nameOf(trip.shopperId) : null,
    balance: balanceFor(entriesQuery.data ?? [], settlement, userId),
    settlementToAnswer:
      settlement && settlement.status === 'asked' && !people.isMe(settlement.askedById)
        ? settlement
        : null,
  };
}
