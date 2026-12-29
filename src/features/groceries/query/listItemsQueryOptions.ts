import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { groceryKeys } from './keys';
import { cartItemsRepository } from '../data/groceryData';
import type { ListItem } from '../domain/ListItem';

export function listItemsQueryOptions(familyId: string) {
  return liveQueryOptions<ListItem[]>({
    queryKey: groceryKeys.listItems(familyId),
    subscribe: (onData, onError) =>
      cartItemsRepository.subscribeToListItems(familyId, onData, onError),
  });
}
