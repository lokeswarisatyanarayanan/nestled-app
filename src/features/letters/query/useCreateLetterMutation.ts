import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/toast';

import { lettersRepository } from '../data';
import type { CreateLetterInput } from '../domain';

export function useCreateLetterMutation() {
  return useMutation({
    mutationFn: (input: CreateLetterInput) => lettersRepository.createLetter(input),
    onError: () =>
      showToast.error({ title: "Couldn't send that letter", message: 'Please try again.' }),
  });
}
