import { useCurrentSession } from '@/library/session/useCurrentSession';

import { useGroceryMutation } from './useGroceryMutation';
import type { ListItemDetails, NewListItem } from '../data/cartItemsRepository';
import { cartItemsRepository } from '../data/groceryData';
import type { ListItem } from '../domain/ListItem';

export function useAddListItemsMutation() {
  const { familyId, userId } = useCurrentSession();
  return useGroceryMutation((items: NewListItem[]) =>
    cartItemsRepository.addItems(familyId, userId, items),
  );
}

export function useSetPickedMutation() {
  return useGroceryMutation(({ itemId, isPicked }: { itemId: string; isPicked: boolean }) =>
    cartItemsRepository.setPicked(itemId, isPicked),
  );
}

export function useSetListItemDetailsMutation() {
  return useGroceryMutation(({ itemId, details }: { itemId: string; details: ListItemDetails }) =>
    cartItemsRepository.setDetails(itemId, details),
  );
}

export function useRemoveListItemsMutation() {
  return useGroceryMutation((itemIds: string[]) => cartItemsRepository.removeItems(itemIds));
}

export function usePutBackListItemsMutation() {
  const { familyId } = useCurrentSession();
  return useGroceryMutation((items: ListItem[]) => cartItemsRepository.putBack(familyId, items));
}
