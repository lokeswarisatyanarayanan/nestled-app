import { useCurrentSession } from '@/library/session/useCurrentSession';

import { useGroceryMutation } from './useGroceryMutation';
import { groceryWrites, inventoryItemsRepository } from '../data/groceryData';
import type { NewKitchenItem } from '../data/inventoryItemsRepository';
import type { PressedKitchenLevel } from '../domain/kitchenLevelChange';
import type { ListItem } from '../domain/ListItem';

export interface KitchenLevelChange {
  name: string;
  category: string | null;
  pressed: PressedKitchenLevel;
  listItem: ListItem | null;
}

export function useTrackItemsMutation() {
  const { familyId, userId } = useCurrentSession();
  return useGroceryMutation((items: NewKitchenItem[]) =>
    inventoryItemsRepository.trackItems(familyId, userId, items),
  );
}

export function useStopTrackingItemsMutation() {
  return useGroceryMutation((itemIds: string[]) => inventoryItemsRepository.stopTracking(itemIds));
}

export function useSetKitchenLevelMutation() {
  const { familyId, userId } = useCurrentSession();
  return useGroceryMutation((change: KitchenLevelChange) =>
    groceryWrites.setKitchenLevel({ familyId, userId, ...change }),
  );
}
