import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { groceryKeys } from './keys';
import { masterListRepository } from '../data/groceryData';
import type { MasterCategory, MasterItem } from '../domain/MasterItem';

export function masterItemsQueryOptions() {
  return liveQueryOptions<MasterItem[]>({
    queryKey: groceryKeys.masterItems(),
    subscribe: (onData, onError) => masterListRepository.subscribeToItems(onData, onError),
  });
}

export function masterCategoriesQueryOptions() {
  return liveQueryOptions<MasterCategory[]>({
    queryKey: groceryKeys.masterCategories(),
    subscribe: (onData, onError) => masterListRepository.subscribeToCategories(onData, onError),
  });
}

export function masterItemNamesQueryOptions() {
  return liveQueryOptions<string[]>({
    queryKey: groceryKeys.masterItemNames(),
    subscribe: (onData, onError) =>
      masterListRepository.subscribeToItems(items => onData(items.map(item => item.name)), onError),
  });
}
