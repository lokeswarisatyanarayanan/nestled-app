import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/toast';

import { inventoryRepository } from '../data';
import type { ItemRhythm } from '../domain';

export function useSetItemRhythmMutation() {
  return useMutation({
    mutationFn: ({ itemId, rhythm }: { itemId: string; rhythm: ItemRhythm }) =>
      inventoryRepository.updateItemRhythm(itemId, rhythm),
    onError: () =>
      showToast.error({
        title: "Couldn't save how often you buy that",
        message: 'Please try again.',
      }),
  });
}
