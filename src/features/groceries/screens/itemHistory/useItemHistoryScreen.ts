import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import type { SessionPerson } from '@/library/session/SessionProvider';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople, type People } from '@/library/session/usePeople';
import { formatTimeAgo } from '@/library/time/formatTime';

import { isSameItemName } from '../../domain/itemNames';
import type { KitchenItem } from '../../domain/KitchenItem';
import type { ListItem } from '../../domain/ListItem';
import { kitchenItemsQueryOptions } from '../../query/kitchenItemsQueryOptions';
import { listItemsQueryOptions } from '../../query/listItemsQueryOptions';
import { usePutBackListItemsMutation, useRemoveListItemsMutation } from '../../query/listMutations';

export interface ItemHistoryRow {
  key: string;
  title: string;
  subtitle: string;
  person: SessionPerson | null;
}

function whoAndWhen(people: People, userId: string | null, date: Date | null): string {
  const who = userId ? people.youOrNameOf(userId) : '';
  const when = date ? formatTimeAgo(date) : '';
  return [who, when].filter(Boolean).join(', ');
}

function historyRows(
  people: People,
  listItem: ListItem | undefined,
  kitchenItem: KitchenItem | undefined,
): ItemHistoryRow[] {
  const rows: ItemHistoryRow[] = [];

  if (listItem?.gettingById) {
    rows.push({
      key: 'getting',
      title: 'Being picked up',
      subtitle: `${people.youOrNameOf(listItem.gettingById)} said they will get it`,
      person: people.personOf(listItem.gettingById),
    });
  }
  if (listItem) {
    rows.push({
      key: 'listed',
      title: 'Put on the list',
      subtitle: whoAndWhen(people, listItem.addedById, listItem.createdAt),
      person: people.personOf(listItem.addedById),
    });
  }
  if (kitchenItem?.updatedAt) {
    rows.push({
      key: 'level',
      title: `Marked ${kitchenItem.level}`,
      subtitle: whoAndWhen(people, kitchenItem.updatedById, kitchenItem.updatedAt),
      person: people.personOf(kitchenItem.updatedById),
    });
  }
  if (kitchenItem?.lastBoughtAt) {
    rows.push({
      key: 'bought',
      title: 'Bought',
      subtitle: formatTimeAgo(kitchenItem.lastBoughtAt),
      person: null,
    });
  }

  return rows;
}

export function useItemHistoryScreen() {
  const router = useRouter();
  const people = usePeople();
  const { name = '' } = useLocalSearchParams<{ name?: string }>();
  const { familyId } = useCurrentSession();
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const kitchenQuery = useQuery(kitchenItemsQueryOptions(familyId));
  const removeItems = useRemoveListItemsMutation();
  const putBackItems = usePutBackListItemsMutation();
  const listItem = (listQuery.data ?? []).find(item => isSameItemName(item.name, name));
  const kitchenItem = (kitchenQuery.data ?? []).find(item => isSameItemName(item.name, name));

  const takeOffList = () => {
    if (!listItem) return;
    removeItems.mutate([listItem.id]);
    showToast.info({
      title: `${listItem.name} taken off`,
      onUndo: () => putBackItems.mutate([listItem]),
      footerButtons: 1,
      aboveTabBar: true,
    });
    router.back();
  };

  return {
    title: listItem?.name ?? kitchenItem?.name ?? name,
    rows: historyRows(people, listItem, kitchenItem),
    isOnList: Boolean(listItem),
    takeOffList,
    goBack: () => router.back(),
  };
}
