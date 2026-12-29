import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { noteKeys } from './noteKeys';
import { notesRepository } from '../data/notesRepository';
import type { Note } from '../domain/note';

export function notesQueryOptions(familyId: string) {
  return liveQueryOptions<Note[]>({
    queryKey: noteKeys.all(familyId),
    subscribe: (onData, onError) => notesRepository.subscribeToNotes(familyId, onData, onError),
  });
}
