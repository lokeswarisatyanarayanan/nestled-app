import { useLiveQuery } from '@/library/query';

import { inventoryRepository } from '../data';
import type { InventoryItem } from '../domain';
import { inventoryKeys } from './keys';

export function useInventoryItemsQuery(familyId: string) {
  return useLiveQuery<InventoryItem[]>({
    queryKey: inventoryKeys.items(familyId),
    subscribe: (onData, onError) => inventoryRepository.subscribeToItems(familyId, onData, onError),
  });
}
