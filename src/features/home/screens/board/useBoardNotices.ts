import { Share } from 'react-native';

import { useQuery } from '@tanstack/react-query';
import { useRouter, type Href } from 'expo-router';

import { activeTripQueryOptions, listItemsQueryOptions } from '@/features/groceries';
import { houseQueryOptions } from '@/features/house';
import type { Settlement } from '@/features/money';
import { formatMoney } from '@/library/money/formatMoney';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';
import { monthNameOf } from '@/library/time/formatTime';

const LIVE_ROUTE = '/live' as Href;
const SETTLE_ROUTE = '/settle' as Href;

export interface BoardNotice {
  key: string;
  tone: 'ink' | 'needsYouOutline' | 'outline';
  title: string;
  number?: string;
  text: string;
  actionLabel: string;
  actionVariant: 'light' | 'attention' | 'outlined';
  onPress: () => void;
}

export function useBoardNotices(settlement: Settlement | null) {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const people = usePeople();
  const tripQuery = useQuery(activeTripQueryOptions(familyId));
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const houseQuery = useQuery(houseQueryOptions(familyId));

  const trip = tripQuery.data ?? null;
  const list = listQuery.data ?? [];
  const houseCode = houseQuery.data?.code ?? '';
  const notices: BoardNotice[] = [];

  if (!people.other) {
    notices.push({
      key: 'solo',
      tone: 'outline',
      title: 'It is just you here',
      text: `Nothing is shared until the other person joins. Code ${houseCode} is sent but not used yet.`,
      actionLabel: 'Send it again',
      actionVariant: 'outlined',
      onPress: () => {
        Share.share({ message: `Join our house on Nestled with the code ${houseCode}` });
      },
    });
  }

  if (trip && !people.isMe(trip.shopperId)) {
    const pickedCount = list.filter(item => item.isPicked).length;
    notices.push({
      key: 'trip',
      tone: 'ink',
      title: `${people.nameOf(trip.shopperId)} is at the shop`,
      text: `${pickedCount} of ${list.length} picked up so far.`,
      actionLabel: 'Watch, or add something',
      actionVariant: 'light',
      onPress: () => router.push(LIVE_ROUTE),
    });
  }

  if (settlement?.status === 'asked' && !people.isMe(settlement.askedById)) {
    notices.push({
      key: 'settle',
      tone: 'needsYouOutline',
      title: `${people.nameOf(settlement.askedById)} wants to settle ${monthNameOf(new Date())}`,
      number: formatMoney(settlement.amountPaise),
      text: 'It needs your yes.',
      actionLabel: 'Have a look',
      actionVariant: 'attention',
      onPress: () => router.push(SETTLE_ROUTE),
    });
  }

  return notices;
}
