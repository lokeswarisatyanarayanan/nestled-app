import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/toast';

import { cartRepository } from '../data';

export function useUpdateQuantityMutation() {
  return useMutation({
    mutationFn: ({ itemId, quantity }: { itemId: string; quantity: number }) =>
      cartRepository.updateQuantity(itemId, quantity),
    onError: () =>
      showToast.error({ title: "Couldn't change the quantity", message: 'Please try again.' }),
  });
}
