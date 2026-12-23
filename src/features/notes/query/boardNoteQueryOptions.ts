import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { noteKeys } from './noteKeys';
import { notesRepository } from '../data/notesRepository';
import type { Note } from '../domain/note';

export function boardNoteQueryOptions(familyId: string) {
  return liveQueryOptions<Note | null>({
    queryKey: noteKeys.board(familyId),
    subscribe: (onData, onError) => notesRepository.subscribeToBoardNote(familyId, onData, onError),
  });
}
