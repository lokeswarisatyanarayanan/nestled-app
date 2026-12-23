import { useState } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { useCurrentSession } from '@/library/session/useCurrentSession';

import { sortByCategory } from '../../domain/categoryGroups';
import {
  countPicked,
  itemsInTrolley,
  itemsToGet,
  quantityText,
  type ListItem,
} from '../../domain/ListItem';
import { leavingEndsTheShop } from '../../domain/shopFinishPlan';
import { activeTripQueryOptions } from '../../query/activeTripQueryOptions';
import { listItemsQueryOptions } from '../../query/listItemsQueryOptions';
import { useSetPickedMutation } from '../../query/listMutations';
import { useEndTripMutation } from '../../query/tripMutations';
import { useMasterList } from '../../query/useMasterList';
import { groceryRoutes } from '../../routes';

export interface ShopScreenRow {
  id: string;
  name: string;
  quantity: string;
  memo: string;
  toggle: () => void;
}

export function useShopScreen() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const masterList = useMasterList();
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const tripQuery = useQuery(activeTripQueryOptions(familyId));
  const setPicked = useSetPickedMutation();
  const endTrip = useEndTripMutation();
  const [isTyping, setIsTyping] = useState(false);
  const items = listQuery.data ?? [];
  const categoryOrder = masterList.categories.map(category => category.name);
  const pickedCount = countPicked(items);
  const leftCount = items.length - pickedCount;

  const toRow = (item: ListItem): ShopScreenRow => ({
    id: item.id,
    name: item.name,
    quantity: quantityText(item),
    memo: item.memo ?? '',
    toggle: () => setPicked.mutate({ itemId: item.id, isPicked: !item.isPicked }),
  });

  const leave = () => {
    if (leavingEndsTheShop(items)) endTrip.mutate(tripQuery.data?.id ?? null);
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace(groceryRoutes.list);
  };

  return {
    isTyping,
    setIsTyping,
    title: leftCount > 0 ? 'left' : 'Got everything',
    count: leftCount > 0 ? `${leftCount}` : undefined,
    leftRows: sortByCategory(itemsToGet(items), categoryOrder).map(toRow),
    startsWithRows: leftCount > 0 && !isTyping,
    trolleyHeading: `In the trolley, ${pickedCount}`,
    trolleyRows: itemsInTrolley(items).map(toRow),
    hasBought: pickedCount > 0,
    finishLabel: pickedCount > 0 ? `Finish, ${pickedCount} bought` : 'Stop shopping',
    finish: () => {
      if (pickedCount > 0) {
        router.push(groceryRoutes.finish);
        return;
      }
      leave();
    },
    leave,
  };
}
