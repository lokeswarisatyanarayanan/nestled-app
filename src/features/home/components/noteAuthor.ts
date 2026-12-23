import type { Note, TapeNoteAuthor } from '@/features/notes';
import type { People } from '@/library/session/usePeople';
import { formatTimeAgo } from '@/library/time/formatTime';

export function authorOfNote(note: Note, people: People, when?: string): TapeNoteAuthor {
  const person = people.personOf(note.authorId);

  return {
    name: people.youOrNameOf(note.authorId),
    initial: person?.initial ?? '?',
    faceTone: person?.faceTone ?? 'fine',
    when: when ?? formatTimeAgo(note.createdAt),
  };
}
