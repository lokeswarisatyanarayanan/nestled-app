import { useCurrentSession } from '@/library/session/useCurrentSession';

import { useGroceryMutation } from './useGroceryMutation';
import { groceryWrites, shoppingTripsRepository } from '../data/groceryData';
import type { LeaveShopInput } from '../data/groceryWrites';
import type { KitchenItem } from '../domain/KitchenItem';
import type { ListItem } from '../domain/ListItem';
import type { PutAwayPlan } from '../domain/putAwayPlan';

export function useStartTripMutation() {
  const { familyId, userId } = useCurrentSession();
  return useGroceryMutation(() => shoppingTripsRepository.startTrip(familyId, userId));
}

export function useLeaveShopMutation() {
  return useGroceryMutation((input: LeaveShopInput) => groceryWrites.leaveShop(input));
}

export function usePutAwayMutation() {
  const { familyId, userId } = useCurrentSession();
  return useGroceryMutation(({ plan, tripId }: { plan: PutAwayPlan; tripId: string | null }) =>
    groceryWrites.putAway({ familyId, userId, plan, tripId }),
  );
}

export function usePutSweepOnListMutation() {
  const { familyId, userId } = useCurrentSession();
  return useGroceryMutation(
    ({ kitchenItems, listItems }: { kitchenItems: KitchenItem[]; listItems: ListItem[] }) =>
      groceryWrites.putSweepOnList({ familyId, userId, kitchenItems, listItems }),
  );
}
