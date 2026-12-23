import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { groceryRepository } from '../data';
import type { GroceryCategory } from '../domain';
import { catalogueKeys } from './keys';

export function groceryCategoriesQueryOptions() {
  return liveQueryOptions<GroceryCategory[]>({
    queryKey: catalogueKeys.categories,
    subscribe: groceryRepository.subscribeToCategories,
  });
}
