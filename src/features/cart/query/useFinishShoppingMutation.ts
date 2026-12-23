import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/toast';

import { cartRepository } from '../data';

export function useFinishShoppingMutation() {
  return useMutation({
    mutationFn: (pickedUpItemIds: string[]) => cartRepository.removeFromCart(pickedUpItemIds),
    onError: () =>
      showToast.error({ title: "Couldn't finish the shop", message: 'Please try again.' }),
  });
}
