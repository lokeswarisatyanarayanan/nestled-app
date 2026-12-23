import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/toast';

import { lettersRepository } from '../data';

export function useDeleteLetterMutation() {
  return useMutation({
    mutationFn: (letterId: string) => lettersRepository.deleteLetter(letterId),
    onError: () =>
      showToast.error({ title: "Couldn't delete that letter", message: 'Please try again.' }),
  });
}
