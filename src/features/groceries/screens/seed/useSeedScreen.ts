import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { useCurrentSession } from '@/library/session/useCurrentSession';

import type { Level } from '../../domain/Level';
import { kitchenItemsQueryOptions } from '../../query/kitchenItemsQueryOptions';
import { useSetLevelMutation } from '../../query/kitchenMutations';
import { groceryRoutes } from '../../routes';

export function useSeedScreen() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const kitchenQuery = useQuery(kitchenItemsQueryOptions(familyId));
  const setLevel = useSetLevelMutation();

  return {
    items: kitchenQuery.data ?? [],
    setLevel: (itemId: string, level: Level) => setLevel.mutate({ itemId, level }),
    openHouse: () => router.replace(groceryRoutes.home),
    goBack: () => router.back(),
  };
}
