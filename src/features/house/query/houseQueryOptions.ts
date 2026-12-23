import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { houseKeys } from './houseKeys';
import { houseRepository } from '../data/houseRepository';
import type { House } from '../domain/House';

export function houseQueryOptions(familyId: string) {
  return liveQueryOptions<House | null>({
    queryKey: houseKeys.house(familyId),
    subscribe: (onData, onError) => houseRepository.subscribeToHouse(familyId, onData, onError),
  });
}
