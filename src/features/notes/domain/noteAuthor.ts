import type { People } from '@/library/session/usePeople';
import { formatShortTimeAgo } from '@/library/time/formatTime';

import type { Note } from './note';
import type { TapeNoteAuthor, TapeNoteSpeaking } from '../components/TapeNote';

export function whoSaidIt(note: Note, people: People): string {
  return `${people.youOrNameOf(note.authorId)} said`;
}

export function whoSaidItWhen(note: Note, people: People, now?: Date): string {
  return `${whoSaidIt(note, people)}, ${formatShortTimeAgo(note.createdAt, now)}`;
}

export function speakingOfNote(note: Note, people: People, under?: string): TapeNoteSpeaking {
  return {
    line: whoSaidIt(note, people),
    under: under ?? formatShortTimeAgo(note.createdAt),
  };
}

export function ownNoteAuthor(note: Note, people: People, now?: Date): TapeNoteAuthor {
  const person = people.personOf(note.authorId);

  return {
    name: whoSaidIt(note, people),
    initial: person?.initial ?? '?',
    faceTone: person?.faceTone ?? 'ink',
    when: formatShortTimeAgo(note.createdAt, now),
  };
}
