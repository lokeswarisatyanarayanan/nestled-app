import { useLiveQuery } from '@/library/query';

import { cartRepository } from '../data';
import type { SuggestedItem } from '../domain';
import { cartKeys } from './keys';

export function useSuggestedItemsQuery(familyId: string) {
  return useLiveQuery<SuggestedItem[]>({
    queryKey: cartKeys.suggestedItems(familyId),
    subscribe: (onData, onError) =>
      cartRepository.subscribeToSuggestedItems(familyId, onData, onError),
  });
}
