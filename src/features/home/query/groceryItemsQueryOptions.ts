import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { groceryRepository } from '../data';
import type { GroceryItem } from '../domain';
import { catalogueKeys } from './keys';

export function groceryItemsQueryOptions() {
  return liveQueryOptions<GroceryItem[]>({
    queryKey: catalogueKeys.items,
    subscribe: groceryRepository.subscribeToItems,
  });
}
