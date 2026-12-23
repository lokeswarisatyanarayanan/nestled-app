import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/toast';

import { cartRepository } from '../data';
import type { AddToCartInput } from '../domain';

export function useAddToCartMutation() {
  return useMutation({
    mutationFn: (input: AddToCartInput) => cartRepository.addToCart(input),
    onError: () =>
      showToast.error({ title: "Couldn't add that to the list", message: 'Please try again.' }),
  });
}
