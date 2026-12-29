import { useCurrentSession } from '@/library/session/useCurrentSession';

import { useGroceryMutation } from './useGroceryMutation';
import { groceryWrites, shoppingTripsRepository } from '../data/groceryData';
import type { ListItem } from '../domain/ListItem';

export function useStartTripMutation() {
  const { familyId, userId } = useCurrentSession();
  return useGroceryMutation(() => shoppingTripsRepository.startTrip(familyId, userId));
}

export function useEndTripMutation() {
  return useGroceryMutation((tripId: string | null) => groceryWrites.endTrip(tripId));
}

export function useFinishShopMutation() {
  const { familyId, userId } = useCurrentSession();
  return useGroceryMutation(
    ({ boughtItems, tripId }: { boughtItems: ListItem[]; tripId: string | null }) =>
      groceryWrites.finishShop({ familyId, userId, boughtItems, tripId }),
  );
}
