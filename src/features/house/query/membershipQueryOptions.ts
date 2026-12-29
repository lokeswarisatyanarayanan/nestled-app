import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { houseKeys } from './houseKeys';
import { houseRepository } from '../data/houseRepository';
import type { HouseMember } from '../domain/HouseMember';

export function membershipQueryOptions(userId: string) {
  return liveQueryOptions<HouseMember | null>({
    queryKey: houseKeys.membership(userId),
    subscribe: (onData, onError) => houseRepository.subscribeToMembership(userId, onData, onError),
  });
}
