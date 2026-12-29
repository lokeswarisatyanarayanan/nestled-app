import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/design/components/feedback/showToast';

const COULD_NOT_SAVE = 'Could not save that. Try again.';

export function useGroceryMutation<Input>(write: (input: Input) => Promise<void>) {
  return useMutation({
    mutationFn: write,
    onError: () => showToast.error({ title: COULD_NOT_SAVE }),
  });
}
