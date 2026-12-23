import { useLiveQuery } from '@/library/query';

import { groceryRepository } from '../data';
import type { GroceryCategory } from '../domain';
import { catalogueKeys } from './keys';

export function useGroceryCategoriesQuery() {
  return useLiveQuery<GroceryCategory[]>({
    queryKey: catalogueKeys.categories,
    subscribe: groceryRepository.subscribeToCategories,
  });
}
