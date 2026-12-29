import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { houseKeys } from './houseKeys';
import { houseRepository } from '../data/houseRepository';
import type { HousePerson } from '../domain/housePerson';

export function signedInPersonQueryOptions() {
  return liveQueryOptions<HousePerson | null>({
    queryKey: houseKeys.signedInPerson,
    subscribe: houseRepository.subscribeToSignedInPerson,
  });
}
