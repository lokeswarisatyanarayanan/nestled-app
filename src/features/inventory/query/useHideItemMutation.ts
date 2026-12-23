import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/toast';

import { inventoryRepository } from '../data';

export function useHideItemMutation() {
  return useMutation({
    mutationFn: (itemId: string) => inventoryRepository.hideItem(itemId),
    onError: () =>
      showToast.error({ title: "Couldn't hide that item", message: 'Please try again.' }),
  });
}
