import { useState } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { isSameItemName } from '../../domain/itemNames';
import {
  listChangeForLevel,
  pressedFromLevel,
  type PressedKitchenLevel,
} from '../../domain/kitchenLevelChange';
import { DEFAULT_QUANTITY, quantityText, type ListItem } from '../../domain/ListItem';
import { kitchenItemsQueryOptions } from '../../query/kitchenItemsQueryOptions';
import { listItemsQueryOptions } from '../../query/listItemsQueryOptions';
import {
  usePutBackListItemsMutation,
  useRemoveListItemsMutation,
  useSetListItemDetailsMutation,
} from '../../query/listMutations';
import { useKitchenLevelChange } from '../../query/useKitchenLevelChange';
import { groceryRoutes } from '../../routes';

export function useItemScreen() {
  const router = useRouter();
  const { name = '' } = useLocalSearchParams<{ name?: string }>();
  const { familyId } = useCurrentSession();
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const kitchenQuery = useQuery(kitchenItemsQueryOptions(familyId));
  const setDetails = useSetListItemDetailsMutation();
  const removeItems = useRemoveListItemsMutation();
  const putBack = usePutBackListItemsMutation();
  const changeKitchenLevel = useKitchenLevelChange();
  const [memoDraft, setMemoDraft] = useState<string | null>(null);

  const item = (listQuery.data ?? []).find(listItem => isSameItemName(listItem.name, name));
  const kitchenItem = (kitchenQuery.data ?? []).find(kitchen => isSameItemName(kitchen.name, name));
  const quantity = item?.quantity ?? DEFAULT_QUANTITY;

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace(groceryRoutes.list);
  };

  const saveMemo = () => {
    if (!item || memoDraft === null || memoDraft.trim() === (item.memo ?? '')) return;
    setDetails.mutate({ itemId: item.id, details: { memo: memoDraft } });
  };

  const leaveWithUndo = (removedItem: ListItem) => {
    showToast.success({
      title: `${removedItem.name} is off the list`,
      onUndo: () => putBack.mutate([removedItem]),
      aboveTabBar: true,
    });
    goBack();
  };

  const setQuantity = (nextQuantity: number) => {
    if (!item || nextQuantity < DEFAULT_QUANTITY) return;
    setDetails.mutate({ itemId: item.id, details: { quantity: nextQuantity } });
  };

  const setLevel = (pressed: PressedKitchenLevel) => {
    const takesItOffTheList = item && listChangeForLevel(pressed, item).kind === 'remove';
    changeKitchenLevel(item?.name ?? name, item?.category ?? null, pressed);
    if (item && takesItOffTheList) leaveWithUndo(item);
  };

  return {
    title: item?.name ?? name,
    isLoading: listQuery.isPending,
    isOnList: Boolean(item),
    quantityText: item ? quantityText(item) || `${quantity}` : `${quantity}`,
    canBuyFewer: quantity > DEFAULT_QUANTITY,
    buyFewer: () => setQuantity(quantity - 1),
    buyMore: () => setQuantity(quantity + 1),
    memo: memoDraft ?? item?.memo ?? '',
    setMemo: setMemoDraft,
    saveMemo,
    level: pressedFromLevel(kitchenItem?.level),
    setLevel,
    takeOffTheList: () => {
      if (!item) return;
      removeItems.mutate([item.id]);
      leaveWithUndo(item);
    },
    done: () => {
      saveMemo();
      goBack();
    },
    goBack,
  };
}
