import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { lettersRepository } from '../data';
import type { Letter } from '../domain';
import { lettersKeys } from './keys';

export function lettersQueryOptions(familyId: string) {
  return liveQueryOptions<Letter[]>({
    queryKey: lettersKeys.list(familyId),
    subscribe: (onData, onError) => lettersRepository.subscribeToLetters(familyId, onData, onError),
  });
}
