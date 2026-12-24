import { useQuery } from '@tanstack/react-query';

import {
  activeTripQueryOptions,
  countRunningOut,
  countToGet,
  kitchenItemsQueryOptions,
  listItemsQueryOptions,
  namesToGetNewestFirst,
  newestNamesLine,
  useJustAddedStore,
} from '@/features/groceries';
import {
  balanceFor,
  moneyEntriesQueryOptions,
  settlementsQueryOptions,
  waitingSettlementOf,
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
  const settlementsQuery = useQuery(settlementsQueryOptions(familyId));
  const queries = [listQuery, kitchenQuery, entriesQuery, settlementsQuery];
  const trip = tripQuery.data ?? null;
  const settlements = settlementsQuery.data ?? [];
  const waiting = waitingSettlementOf(settlements);
  const timesAdded = useJustAddedStore(state => state.timesAdded);
  const otherIsShopping = trip !== null && !people.isMe(trip.shopperId);

  return {
    isLoading: queries.some(query => query.isPending),
    hasFailed: queries.some(query => query.isError),
    tryAgain: () => queries.forEach(query => void query.refetch()),
    toGet: countToGet(listQuery.data ?? []),
    toGetLine: newestNamesLine(namesToGetNewestFirst(listQuery.data ?? [])),
    timesAdded,
    runningOut: countRunningOut(kitchenQuery.data ?? []),
    shopperName: otherIsShopping ? people.nameOf(trip.shopperId) : null,
    balance: balanceFor(entriesQuery.data ?? [], settlements, userId),
    settlementToAnswer: waiting && !people.isMe(waiting.askedById) ? waiting : null,
  };
}
