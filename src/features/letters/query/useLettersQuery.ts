import { useLiveQuery } from '@/library/query';

import { lettersRepository } from '../data';
import type { Letter } from '../domain';
import { lettersKeys } from './keys';

export function useLettersQuery(familyId: string) {
  return useLiveQuery<Letter[]>({
    queryKey: lettersKeys.list(familyId),
    subscribe: (onData, onError) => lettersRepository.subscribeToLetters(familyId, onData, onError),
  });
}
