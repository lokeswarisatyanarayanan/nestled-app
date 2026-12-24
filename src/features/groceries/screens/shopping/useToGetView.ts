import { Linking, Share } from 'react-native';

import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople, type People } from '@/library/session/usePeople';

import {
  countPicked,
  countToGet,
  listAsMessage,
  quantityText,
  type ListItem,
} from '../../domain/ListItem';
import { mainButtonLabel, toGetSections } from '../../domain/toGetSections';
import { activeTripQueryOptions } from '../../query/activeTripQueryOptions';
import { listItemsQueryOptions } from '../../query/listItemsQueryOptions';
import { useSetPickedMutation } from '../../query/listMutations';
import { useStartTripMutation } from '../../query/tripMutations';
import { useMasterList } from '../../query/useMasterList';
import { groceryRoutes } from '../../routes';
import { useJustAddedStore } from '../../state/justAddedStore';

export interface ToGetRow {
  id: string;
  title: string;
  value: string | undefined;
  subtitle: string | undefined;
  needsYou: boolean;
  isPicked: boolean;
  open: () => void;
  toggle: () => void;
}

function subtitleFor(item: ListItem, people: People): string {
  if (item.memo) return item.memo;
  if (item.gettingById) {
    return `${people.isMe(item.gettingById) ? 'You are' : `${people.nameOf(item.gettingById)} is`} getting it`;
  }
  if (item.reason === 'out') return 'Out at home';
  return people.isMe(item.addedById) ? '' : `Added by ${people.nameOf(item.addedById)}`;
}

async function sendOnWhatsApp(message: string) {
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
}

export function useToGetView() {
  const router = useRouter();
  const people = usePeople();
  const { familyId } = useCurrentSession();
  const masterList = useMasterList();
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const tripQuery = useQuery(activeTripQueryOptions(familyId));
  const justAddedNames = useJustAddedStore(state => state.names);
  const startTrip = useStartTripMutation();
  const setPicked = useSetPickedMutation();
  const items = listQuery.data ?? [];
  const trip = tripQuery.data ?? null;
  const otherIsShopping = trip !== null && !people.isMe(trip.shopperId);
  const shopperName = trip ? people.nameOf(trip.shopperId) : '';
  const boughtCount = countPicked(items);
  const leftCount = countToGet(items);

  const toRow = (item: ListItem): ToGetRow => ({
    id: item.id,
    title: item.name,
    value: quantityText(item) || undefined,
    subtitle: subtitleFor(item, people) || undefined,
    needsYou: !item.memo && !item.gettingById && item.reason === 'out',
    isPicked: item.isPicked,
    open: () => router.push(groceryRoutes.item(item.name)),
    toggle: () => setPicked.mutate({ itemId: item.id, isPicked: !item.isPicked }),
  });

  const sections = toGetSections({
    items,
    justAddedNames,
    categoryOrder: masterList.categories.map(category => category.name),
    otherIsShopping,
  });

  const openShop = () => {
    if (!trip) startTrip.mutate(undefined);
    router.push(groceryRoutes.shop);
  };

  return {
    isLoading: listQuery.isPending,
    hasFailed: listQuery.isError && !listQuery.data,
    tryAgain: () => void listQuery.refetch(),
    isEmpty: items.length === 0,
    canTick: !otherIsShopping,
    addLabel: otherIsShopping ? `Add before ${shopperName} pays` : 'Add something',
    shoppingNotice: otherIsShopping
      ? `${shopperName} is shopping, ${boughtCount} of ${items.length}`
      : null,
    justAddedRows: sections.justAdded.map(toRow),
    sections: sections.sections.map(section => ({
      title: section.title,
      rows: section.items.map(toRow),
    })),
    got: sections.got ? { title: sections.got.title, rows: sections.got.items.map(toRow) } : null,
    otherWays:
      items.length > 0 && !otherIsShopping
        ? {
            openBigView: boughtCount > 0 && leftCount > 0 ? openShop : undefined,
            send: () => void sendOnWhatsApp(listAsMessage(items)),
          }
        : null,
    mainButton:
      items.length > 0 && !otherIsShopping
        ? {
            label: mainButtonLabel(boughtCount),
            onPress: boughtCount > 0 ? () => router.push(groceryRoutes.finish) : openShop,
          }
        : null,
  };
}

export type ToGet = ReturnType<typeof useToGetView>;
