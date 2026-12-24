import { useQuery } from '@tanstack/react-query';

import {
  activeTripQueryOptions,
  kitchenItemsQueryOptions,
  listItemsQueryOptions,
  namesAtLevel,
  namesToGetNewestFirst,
  useJustAddedStore,
} from '@/features/groceries';
import {
  balanceFor,
  moneyEntriesQueryOptions,
  monthSpendFor,
  settlementsQueryOptions,
  waitingSettlementOf,
} from '@/features/money';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';

export function useBoardGlance(budgetPaise: number) {
  const { familyId, userId } = useCurrentSession();
  const people = usePeople();
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const kitchenQuery = useQuery(kitchenItemsQueryOptions(familyId));
  const tripQuery = useQuery(activeTripQueryOptions(familyId));
  const entriesQuery = useQuery(moneyEntriesQueryOptions(familyId));
  const settlementsQuery = useQuery(settlementsQueryOptions(familyId));
  const timesAdded = useJustAddedStore(state => state.timesAdded);
  const queries = [listQuery, kitchenQuery, entriesQuery, settlementsQuery];
  const trip = tripQuery.data ?? null;
  const kitchenItems = kitchenQuery.data ?? [];
  const entries = entriesQuery.data ?? [];
  const settlements = settlementsQuery.data ?? [];
  const waiting = waitingSettlementOf(settlements);
  const otherIsShopping = trip !== null && !people.isMe(trip.shopperId);

  return {
    isLoading: queries.some(query => query.isPending),
    hasFailed: queries.some(query => query.isError),
    tryAgain: () => queries.forEach(query => void query.refetch()),
    namesToGet: namesToGetNewestFirst(listQuery.data ?? []),
    timesAdded,
    kitchenHasItems: kitchenItems.length > 0,
    outNames: namesAtLevel(kitchenItems, 'out'),
    lowCount: namesAtLevel(kitchenItems, 'low').length,
    shopperName: otherIsShopping ? people.nameOf(trip.shopperId) : null,
    balance: balanceFor(entries, settlements, userId),
    spend: monthSpendFor(entries, new Date(), budgetPaise),
    settlementToAnswer: waiting && !people.isMe(waiting.askedById) ? waiting : null,
  };
}
