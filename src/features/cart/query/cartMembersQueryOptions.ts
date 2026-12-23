import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { cartRepository } from '../data';
import type { CartMember } from '../domain';
import { cartKeys } from './keys';

export function cartMembersQueryOptions(familyId: string) {
  return liveQueryOptions<CartMember[]>({
    queryKey: cartKeys.members(familyId),
    subscribe: (onData, onError) => cartRepository.subscribeToMembers(familyId, onData, onError),
  });
}
