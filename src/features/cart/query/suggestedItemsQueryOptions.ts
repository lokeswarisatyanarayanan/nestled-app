import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { cartRepository } from '../data';
import type { SuggestedItem } from '../domain';
import { cartKeys } from './keys';

export function suggestedItemsQueryOptions(familyId: string) {
  return liveQueryOptions<SuggestedItem[]>({
    queryKey: cartKeys.suggestedItems(familyId),
    subscribe: (onData, onError) =>
      cartRepository.subscribeToSuggestedItems(familyId, onData, onError),
  });
}
