import { useLiveQuery } from '@/library/query';

import { groceryRepository } from '../data';
import type { GroceryItem } from '../domain';
import { catalogueKeys } from './keys';

export function useGroceryItemsQuery() {
  return useLiveQuery<GroceryItem[]>({
    queryKey: catalogueKeys.items,
    subscribe: groceryRepository.subscribeToItems,
  });
}
