import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { cartRepository } from '../data';
import type { CartItem } from '../domain';
import { cartKeys } from './keys';

export function cartItemsQueryOptions(familyId: string) {
  return liveQueryOptions<CartItem[]>({
    queryKey: cartKeys.items(familyId),
    subscribe: (onData, onError) => cartRepository.subscribeToCartItems(familyId, onData, onError),
  });
}
