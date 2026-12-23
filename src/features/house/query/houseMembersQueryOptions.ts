import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { houseKeys } from './houseKeys';
import { houseRepository } from '../data/houseRepository';
import type { HouseMember } from '../domain/HouseMember';

export function houseMembersQueryOptions(familyId: string) {
  return liveQueryOptions<HouseMember[]>({
    queryKey: houseKeys.members(familyId),
    subscribe: (onData, onError) => houseRepository.subscribeToMembers(familyId, onData, onError),
  });
}
