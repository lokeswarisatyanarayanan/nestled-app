import { useState } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { changedItemDetails } from '../../domain/itemDetails';
import { isSameItemName } from '../../domain/itemNames';
import { DEFAULT_QUANTITY, quantityText } from '../../domain/ListItem';
import { listItemsQueryOptions } from '../../query/listItemsQueryOptions';
import {
  usePutBackListItemsMutation,
  useRemoveListItemsMutation,
  useSetListItemDetailsMutation,
} from '../../query/listMutations';
import { groceryRoutes } from '../../routes';

export function useItemScreen() {
  const router = useRouter();
  const { name = '' } = useLocalSearchParams<{ name?: string }>();
  const { familyId } = useCurrentSession();
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const setDetails = useSetListItemDetailsMutation();
  const removeItems = useRemoveListItemsMutation();
  const putBack = usePutBackListItemsMutation();
  const [memoDraft, setMemoDraft] = useState<string | null>(null);
  const [quantityDraft, setQuantityDraft] = useState<number | null>(null);

  const item = (listQuery.data ?? []).find(listItem => isSameItemName(listItem.name, name));
  const quantity = quantityDraft ?? item?.quantity ?? DEFAULT_QUANTITY;
  const memo = memoDraft ?? item?.memo ?? '';
  const changes = item ? changedItemDetails(item, { quantity, memo }) : null;

  const leave = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace(groceryRoutes.list);
  };

  return {
    title: item?.name ?? name,
    isLoading: listQuery.isPending,
    isOnList: Boolean(item),
    quantity,
    quantityText: item ? quantityText({ ...item, quantity }) || `${quantity}` : `${quantity}`,
    canBuyFewer: quantity > DEFAULT_QUANTITY,
    buyFewer: () => setQuantityDraft(Math.max(DEFAULT_QUANTITY, quantity - 1)),
    buyMore: () => setQuantityDraft(quantity + 1),
    memo,
    setMemo: setMemoDraft,
    hasTyped: changes?.memo !== undefined,
    takeOffTheList: () => {
      if (!item) return;
      removeItems.mutate([item.id]);
      showToast.success({
        title: `${item.name} is off the list`,
        onUndo: () => putBack.mutate([item]),
      });
      leave();
    },
    done: () => {
      if (item && changes) setDetails.mutate({ itemId: item.id, details: changes });
      leave();
    },
    leave,
  };
}
