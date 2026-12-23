import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/toast';

import { inventoryRepository } from '../data';
import type { InventoryState } from '../domain';

export function useSetItemStateMutation() {
  return useMutation({
    mutationFn: ({ itemId, state }: { itemId: string; state: InventoryState }) =>
      inventoryRepository.updateItemState(itemId, state),
    onError: () =>
      showToast.error({ title: "Couldn't update that item", message: 'Please try again.' }),
  });
}
