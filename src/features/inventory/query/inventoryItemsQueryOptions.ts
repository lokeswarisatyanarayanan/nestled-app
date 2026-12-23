import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { inventoryRepository } from '../data';
import type { InventoryItem } from '../domain';
import { inventoryKeys } from './keys';

export function inventoryItemsQueryOptions(familyId: string) {
  return liveQueryOptions<InventoryItem[]>({
    queryKey: inventoryKeys.items(familyId),
    subscribe: (onData, onError) => inventoryRepository.subscribeToItems(familyId, onData, onError),
  });
}
