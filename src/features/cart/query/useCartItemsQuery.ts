import { useLiveQuery } from '@/library/query';

import { cartRepository } from '../data';
import type { CartItem } from '../domain';
import { cartKeys } from './keys';

export function useCartItemsQuery(familyId: string) {
  return useLiveQuery<CartItem[]>({
    queryKey: cartKeys.items(familyId),
    subscribe: (onData, onError) => cartRepository.subscribeToCartItems(familyId, onData, onError),
  });
}
