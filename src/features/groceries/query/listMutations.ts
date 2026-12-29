import { useQueryClient } from '@tanstack/react-query';

import { useCurrentSession } from '@/library/session/useCurrentSession';

import { listItemsQueryOptions } from './listItemsQueryOptions';
import { useGroceryMutation } from './useGroceryMutation';
import type { ListItemDetails, NewListItem } from '../data/cartItemsRepository';
import { cartItemsRepository } from '../data/groceryData';
import type { ListItem } from '../domain/ListItem';

export function useAddListItemsMutation() {
  const { familyId, userId } = useCurrentSession();
  const queryClient = useQueryClient();
  return useGroceryMutation((items: NewListItem[]) => {
    const onList = queryClient.getQueryData(listItemsQueryOptions(familyId).queryKey) ?? [];
    return cartItemsRepository.addItems(
      familyId,
      userId,
      items,
      onList.map(item => item.name),
    );
  });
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
