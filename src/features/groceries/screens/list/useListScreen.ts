import { Linking, Share } from 'react-native';

import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople, type People } from '@/library/session/usePeople';
import { countThings } from '@/library/text/countThings';

import { itemsToBuy } from '../../domain/KitchenItem';
import { listAsMessage, type ListItem } from '../../domain/ListItem';
import { activeTripQueryOptions } from '../../query/activeTripQueryOptions';
import { kitchenItemsQueryOptions } from '../../query/kitchenItemsQueryOptions';
import { listItemsQueryOptions } from '../../query/listItemsQueryOptions';
import { useStartTripMutation } from '../../query/tripMutations';
import { groceryRoutes } from '../../routes';

export interface ListScreenRow {
  id: string;
  title: string;
  subtitle: string;
  needsYou: boolean;
  onPress: () => void;
}

function subtitleFor(item: ListItem, people: People): string {
  if (item.gettingById) {
    return `${people.isMe(item.gettingById) ? 'You are' : `${people.nameOf(item.gettingById)} is`} getting it`;
  }
  if (item.reason === 'out') return 'Out at home';
  if (item.reason === 'low') return 'Running low';
  return `Added by ${people.isMe(item.addedById) ? 'you' : people.nameOf(item.addedById)}`;
}

function sweepInvitation(markedCount: number): string {
  return markedCount > 0
    ? `${countThings(markedCount)} already marked low or out. It takes about a minute.`
    : 'Mark what is low and the list writes itself. It takes about a minute.';
}

export function useListScreen() {
  const router = useRouter();
  const people = usePeople();
  const { familyId } = useCurrentSession();
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const kitchenQuery = useQuery(kitchenItemsQueryOptions(familyId));
  const tripQuery = useQuery(activeTripQueryOptions(familyId));
  const startTrip = useStartTripMutation();
  const items = listQuery.data ?? [];
  const trip = tripQuery.data ?? null;
  const someoneElseIsShopping = trip !== null && !people.isMe(trip.shopperId);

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

  const goToShop = () => {
    if (someoneElseIsShopping) {
      router.push(groceryRoutes.live);
      return;
    }
    if (!trip) startTrip.mutate(undefined);
    router.push(groceryRoutes.shop);
  };

  const shopLabel = () => {
    if (someoneElseIsShopping && trip) return `${people.nameOf(trip.shopperId)} is at the shop`;
    return trip ? 'Back to the shop' : 'I am going to the shop';
  };

  return {
    isLoading: listQuery.isPending,
    hasFailed: listQuery.isError && !listQuery.data,
    tryAgain: () => listQuery.refetch(),
    isEmpty: items.length === 0,
    title: items.length === 0 ? 'The list' : `${countThings(items.length)} to get`,
    sweepInvitation: sweepInvitation(itemsToBuy(kitchenQuery.data ?? []).length),
    rows: items.map<ListScreenRow>(item => ({
      id: item.id,
      title: item.name,
      subtitle: subtitleFor(item, people),
      needsYou: item.reason !== null,
      onPress: () => router.push(groceryRoutes.itemHistory(item.name)),
    })),
    shopLabel: shopLabel(),
    sendList,
    goToShop,
    addOneThing: () => router.push(groceryRoutes.add),
    startSweep: () => router.push(groceryRoutes.sweep),
  };
}
