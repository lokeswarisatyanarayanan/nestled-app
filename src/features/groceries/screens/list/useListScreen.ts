import { useState } from 'react';
import { Linking, Share } from 'react-native';

import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople, type People } from '@/library/session/usePeople';

import { groupByCategory } from '../../domain/categoryGroups';
import {
  countPicked,
  countToGet,
  itemsInTrolley,
  itemsToGet,
  listAsMessage,
  quantityText,
  type ListItem,
} from '../../domain/ListItem';
import { activeTripQueryOptions } from '../../query/activeTripQueryOptions';
import { listItemsQueryOptions } from '../../query/listItemsQueryOptions';
import { useStartTripMutation } from '../../query/tripMutations';
import { useMasterList } from '../../query/useMasterList';
import { groceryRoutes } from '../../routes';

export interface ListScreenRow {
  id: string;
  title: string;
  value: string;
  subtitle: string;
  needsYou: boolean;
  onPress: () => void;
}

export interface ListScreenGroup {
  heading: string | null;
  rows: ListScreenRow[];
}

function subtitleFor(item: ListItem, people: People): string {
  if (item.memo) return item.memo;
  if (item.gettingById) {
    return `${people.isMe(item.gettingById) ? 'You are' : `${people.nameOf(item.gettingById)} is`} getting it`;
  }
  if (item.reason === 'out') return 'Out at home';
  return people.isMe(item.addedById) ? '' : `Added by ${people.nameOf(item.addedById)}`;
}

function needsYou(item: ListItem): boolean {
  return !item.memo && !item.gettingById && item.reason === 'out';
}

export function useListScreen() {
  const router = useRouter();
  const people = usePeople();
  const { familyId } = useCurrentSession();
  const masterList = useMasterList();
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const tripQuery = useQuery(activeTripQueryOptions(familyId));
  const startTrip = useStartTripMutation();
  const [isTyping, setIsTyping] = useState(false);
  const items = listQuery.data ?? [];
  const trip = tripQuery.data ?? null;
  const someoneElseIsShopping = trip !== null && !people.isMe(trip.shopperId);
  const shopperName = trip ? people.nameOf(trip.shopperId) : '';
  const categoryOrder = masterList.categories.map(category => category.name);

  const toRow = (item: ListItem): ListScreenRow => ({
    id: item.id,
    title: item.name,
    value: quantityText(item),
    subtitle: subtitleFor(item, people),
    needsYou: needsYou(item),
    onPress: () => router.push(groceryRoutes.item(item.name)),
  });

  const sendList = async () => {
    const message = listAsMessage(items);
    const whatsAppLink = `whatsapp://send?text=${encodeURIComponent(message)}`;
    try {
      if (await Linking.canOpenURL(whatsAppLink)) {
        await Linking.openURL(whatsAppLink);
        return;
      }
      await Share.share({ message });
    } catch {
      await Share.share({ message });
    }
  };

  const startShopping = () => {
    if (!trip) startTrip.mutate(undefined);
    router.push(groceryRoutes.shop);
  };

  return {
    isLoading: listQuery.isPending,
    hasFailed: listQuery.isError && !listQuery.data,
    tryAgain: () => listQuery.refetch(),
    isEmpty: items.length === 0,
    isTyping,
    setIsTyping,
    title: 'to get',
    count: `${countToGet(items)}`,
    addLabel: someoneElseIsShopping ? `Add before ${shopperName} pays` : 'Add something',
    shoppingNotice: someoneElseIsShopping
      ? `${shopperName} is shopping, ${countPicked(items)} of ${items.length}`
      : null,
    suggestsOftenBought: !someoneElseIsShopping,
    groups: groupByCategory(itemsToGet(items), categoryOrder).map<ListScreenGroup>(group => ({
      heading: group.heading,
      rows: group.items.map(toRow),
    })),
    trolleyRows: itemsInTrolley(items).map(toRow),
    showsSend: !someoneElseIsShopping && countToGet(items) > 0,
    showsStartShopping: items.length > 0 && !someoneElseIsShopping && !isTyping,
    sendList,
    startShopping,
    openKitchen: () => router.push(groceryRoutes.kitchen),
  };
}
