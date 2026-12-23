import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/toast';

import { cartRepository } from '../data';

export function useUpdateNoteMutation() {
  return useMutation({
    mutationFn: ({ itemId, note }: { itemId: string; note: string | undefined }) =>
      cartRepository.updateNote(itemId, note),
    onError: () =>
      showToast.error({ title: "Couldn't save the note", message: 'Please try again.' }),
  });
}
