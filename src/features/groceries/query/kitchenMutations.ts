import { useCurrentSession } from '@/library/session/useCurrentSession';

import { useGroceryMutation } from './useGroceryMutation';
import { inventoryItemsRepository } from '../data/groceryData';
import type { NewKitchenItem } from '../data/inventoryItemsRepository';
import type { KitchenItem } from '../domain/KitchenItem';
import type { Level } from '../domain/Level';

export function useTrackItemsMutation() {
  const { familyId, userId } = useCurrentSession();
  return useGroceryMutation((items: NewKitchenItem[]) =>
    inventoryItemsRepository.trackItems(familyId, userId, items),
  );
}

export function useSetLevelMutation() {
  const { userId } = useCurrentSession();
  return useGroceryMutation(({ itemId, level }: { itemId: string; level: Level }) =>
    inventoryItemsRepository.setLevel(itemId, userId, level),
  );
}

export function useStopTrackingMutation() {
  return useGroceryMutation((itemIds: string[]) => inventoryItemsRepository.stopTracking(itemIds));
}

export function usePutBackKitchenItemsMutation() {
  const { familyId } = useCurrentSession();
  return useGroceryMutation((items: KitchenItem[]) =>
    inventoryItemsRepository.putBack(familyId, items),
  );
}
