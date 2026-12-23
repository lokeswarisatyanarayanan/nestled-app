import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/toast';

import { cartRepository } from '../data';
import type { CartItemStatus } from '../domain';

export function useUpdateStatusMutation() {
  return useMutation({
    mutationFn: ({ itemId, status }: { itemId: string; status: CartItemStatus }) =>
      cartRepository.updateStatus(itemId, status),
    onError: () =>
      showToast.error({ title: "Couldn't update that item", message: 'Please try again.' }),
  });
}
