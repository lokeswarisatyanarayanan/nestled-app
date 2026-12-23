import type { People } from '@/library/session/usePeople';
import { formatTimeAgo } from '@/library/time/formatTime';

import { canChangeNote, type Note } from './note';
import type { TapeNoteAuthor } from '../components/TapeNote';

export const NO_NOTES_AUTHOR: TapeNoteAuthor = { name: 'No notes yet' };

export function authorOfNote(note: Note, people: People, when?: string): TapeNoteAuthor {
  const person = people.personOf(note.authorId);

  return {
    name: people.youOrNameOf(note.authorId),
    initial: person?.initial ?? '?',
    faceTone: person?.faceTone ?? 'ink',
    when: when ?? formatTimeAgo(note.createdAt),
  };
}

export function newestNoteAuthor(note: Note, people: People, now?: Date): TapeNoteAuthor {
  const author = authorOfNote(note, people, formatTimeAgo(note.createdAt, now));
  const isMine = canChangeNote(note, people.me.userId);

  return { ...author, name: isMine ? 'Your note' : `Note from ${author.name}` };
}
