import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { groceryKeys } from './keys';
import { shoppingTripsRepository } from '../data/groceryData';
import type { ShoppingTrip } from '../domain/ShoppingTrip';

export function activeTripQueryOptions(familyId: string) {
  return liveQueryOptions<ShoppingTrip | null>({
    queryKey: groceryKeys.activeTrip(familyId),
    subscribe: (onData, onError) =>
      shoppingTripsRepository.subscribeToActiveTrip(familyId, onData, onError),
  });
}
