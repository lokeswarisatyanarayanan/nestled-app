import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { useCurrentSession } from '@/library/session/useCurrentSession';

import { sortByCategory } from '../../domain/categoryGroups';
import { pressedFromLevel, type PressedKitchenLevel } from '../../domain/kitchenLevelChange';
import { kitchenItemsQueryOptions } from '../../query/kitchenItemsQueryOptions';
import { useKitchenLevelChange } from '../../query/useKitchenLevelChange';
import { useMasterList } from '../../query/useMasterList';
import { groceryRoutes } from '../../routes';

export interface KitchenScreenRow {
  id: string;
  name: string;
  level: PressedKitchenLevel;
  setLevel: (pressed: PressedKitchenLevel) => void;
}

export function useKitchenScreen() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const masterList = useMasterList();
  const kitchenQuery = useQuery(kitchenItemsQueryOptions(familyId));
  const changeKitchenLevel = useKitchenLevelChange();
  const categoryOrder = masterList.categories.map(category => category.name);
  const items = sortByCategory(kitchenQuery.data ?? [], categoryOrder);

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace(groceryRoutes.list);
  };

  return {
    isLoading: kitchenQuery.isPending,
    hasFailed: kitchenQuery.isError && !kitchenQuery.data,
    tryAgain: () => kitchenQuery.refetch(),
    isEmpty: items.length === 0,
    rows: items.map<KitchenScreenRow>(item => ({
      id: item.id,
      name: item.name,
      level: pressedFromLevel(item.level),
      setLevel: pressed => changeKitchenLevel(item.name, item.category, pressed),
    })),
    goBack,
  };
}
