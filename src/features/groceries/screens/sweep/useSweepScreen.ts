import { useState } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { countThings } from '@/library/text/countThings';

import { itemsToBuy, type KitchenItem } from '../../domain/KitchenItem';
import type { Level } from '../../domain/Level';
import { kitchenItemsQueryOptions } from '../../query/kitchenItemsQueryOptions';
import {
  usePutBackKitchenItemsMutation,
  useSetLevelMutation,
  useStopTrackingMutation,
} from '../../query/kitchenMutations';
import { listItemsQueryOptions } from '../../query/listItemsQueryOptions';
import { usePutSweepOnListMutation } from '../../query/tripMutations';
import { groceryRoutes } from '../../routes';

export function useSweepScreen() {
  const router = useRouter();
  const { editing } = useLocalSearchParams<{ editing?: string }>();
  const { familyId } = useCurrentSession();
  const kitchenQuery = useQuery(kitchenItemsQueryOptions(familyId));
  const listQuery = useQuery(listItemsQueryOptions(familyId));
  const setLevel = useSetLevelMutation();
  const stopTracking = useStopTrackingMutation();
  const putBackItems = usePutBackKitchenItemsMutation();
  const putSweepOnList = usePutSweepOnListMutation();
  const [isEditing, setIsEditing] = useState(Boolean(editing));
  const kitchenItems = kitchenQuery.data ?? [];
  const countToBuy = itemsToBuy(kitchenItems).length;

  const removeItem = (item: KitchenItem) => {
    stopTracking.mutate([item.id]);
    showToast.info({
      title: `${item.name} left the sweep`,
      onUndo: () => putBackItems.mutate([item]),
      footerButtons: 1,
    });
  };

  const finish = () => {
    if (isEditing) {
      setIsEditing(false);
      return;
    }
    if (countToBuy === 0) {
      router.replace(groceryRoutes.home);
      return;
    }
    putSweepOnList.mutate({ kitchenItems, listItems: listQuery.data ?? [] });
    router.replace(groceryRoutes.list);
  };

  const finishLabel = () => {
    if (isEditing) return 'Done editing';
    return countToBuy > 0
      ? `Put ${countThings(countToBuy)} on the list`
      : 'Nothing needed, all plenty';
  };

  return {
    isEditing,
    title: isEditing ? 'Edit the sweep' : 'What is running out?',
    editLabel: isEditing ? 'Done' : 'Edit',
    toggleEditing: () => setIsEditing(current => !current),
    items: kitchenItems,
    setLevel: (itemId: string, level: Level) => setLevel.mutate({ itemId, level }),
    removeItem,
    trackSomethingElse: () => router.push(groceryRoutes.sweepAdd),
    finishLabel: finishLabel(),
    finish,
    goBack: () => router.back(),
  };
}
