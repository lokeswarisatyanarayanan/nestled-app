import { useQuery } from '@tanstack/react-query';
import { useRouter, type Href } from 'expo-router';

import { listItemsQueryOptions } from '@/features/groceries';
import {
  balanceFor,
  currentSettlementQueryOptions,
  moneyEntriesQueryOptions,
} from '@/features/money';
import { formatMoney } from '@/library/money/formatMoney';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';

const LIST_ROUTE = '/(tabs)/list' as Href;
const MONEY_ROUTE = '/(tabs)/money' as Href;

export interface HouseStat {
  key: string;
  number: string;
  label: string;
  tone: 'fine' | 'needsYou';
  onPress: () => void;
}

export function useHouseStats() {
  const router = useRouter();
  const { familyId, userId } = useCurrentSession();
  const { otherName } = usePeople();
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const entriesQuery = useQuery(moneyEntriesQueryOptions(familyId));
  const settlementQuery = useQuery(currentSettlementQueryOptions(familyId));

  const entries = entriesQuery.data ?? [];
  const settlement = settlementQuery.data ?? null;
  const balance = balanceFor(entries, settlement, userId);
  const owesLabel = {
    even: 'Nobody owes',
    theyOwe: `${otherName} owes you`,
    youOwe: `You owe ${otherName}`,
  }[balance.direction];

  const stats: HouseStat[] = [
    {
      key: 'list',
      number: String((listQuery.data ?? []).length),
      label: 'On the list',
      tone: 'fine',
      onPress: () => router.navigate(LIST_ROUTE),
    },
    {
      key: 'money',
      number: formatMoney(balance.amountPaise),
      label: owesLabel,
      tone: balance.direction === 'youOwe' ? 'needsYou' : 'fine',
      onPress: () => router.navigate(MONEY_ROUTE),
    },
  ];

  return {
    stats,
    entries,
    settlement,
    balance,
    isLoading: listQuery.isPending || entriesQuery.isPending || settlementQuery.isPending,
    hasFailed: listQuery.isError || entriesQuery.isError || settlementQuery.isError,
    tryAgain: () => {
      listQuery.refetch();
      entriesQuery.refetch();
      settlementQuery.refetch();
    },
  };
}
