import { useLiveQuery } from '@/library/query';

import { cartRepository } from '../data';
import type { CartMember } from '../domain';
import { cartKeys } from './keys';

export function useCartMembersQuery(familyId: string) {
  return useLiveQuery<CartMember[]>({
    queryKey: cartKeys.members(familyId),
    subscribe: (onData, onError) => cartRepository.subscribeToMembers(familyId, onData, onError),
  });
}
