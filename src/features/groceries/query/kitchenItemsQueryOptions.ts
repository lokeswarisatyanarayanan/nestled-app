import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { groceryKeys } from './keys';
import { inventoryItemsRepository } from '../data/groceryData';
import type { KitchenItem } from '../domain/KitchenItem';

export function kitchenItemsQueryOptions(familyId: string) {
  return liveQueryOptions<KitchenItem[]>({
    queryKey: groceryKeys.kitchenItems(familyId),
    subscribe: (onData, onError) =>
      inventoryItemsRepository.subscribeToKitchenItems(familyId, onData, onError),
  });
}
