import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/toast';

import { cartRepository } from '../data';

export function useRemoveFromCartMutation() {
  return useMutation({
    mutationFn: (itemIds: string[]) => cartRepository.removeFromCart(itemIds),
    onError: () =>
      showToast.error({ title: "Couldn't remove that item", message: 'Please try again.' }),
  });
}
