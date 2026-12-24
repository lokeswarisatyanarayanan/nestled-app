import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { sortByCategory } from '../../domain/categoryGroups';
import type { KitchenItem } from '../../domain/KitchenItem';
import { sectionsByKind } from '../../domain/toGetSections';
import { kitchenItemsQueryOptions } from '../../query/kitchenItemsQueryOptions';
import { useStopTrackingItemsMutation, useTrackItemsMutation } from '../../query/kitchenMutations';
import { useMasterList } from '../../query/useMasterList';
import { groceryRoutes } from '../../routes';

export function useEditKitchenScreen() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const masterList = useMasterList();
  const kitchenQuery = useQuery(kitchenItemsQueryOptions(familyId));
  const stopTracking = useStopTrackingItemsMutation();
  const trackAgain = useTrackItemsMutation();
  const categoryOrder = masterList.categories.map(category => category.name);
  const items = sortByCategory(kitchenQuery.data ?? [], categoryOrder);

  const remove = (item: KitchenItem) => {
    stopTracking.mutate([item.id]);
    showToast.info({
      title: `${item.name} is out of the kitchen`,
      aboveTabBar: true,
      onUndo: () => trackAgain.mutate([{ name: item.name, category: item.category }]),
    });
  };

  return {
    isLoading: kitchenQuery.isPending,
    sections: sectionsByKind(items).map(section => ({
      title: section.title,
      rows: section.items.map(item => ({
        id: item.id,
        name: item.name,
        remove: () => remove(item),
      })),
    })),
    goBack: () => {
      if (router.canGoBack()) router.back();
      else router.replace(groceryRoutes.kitchen);
    },
  };
}
