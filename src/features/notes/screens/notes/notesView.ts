import type { People } from '@/library/session/usePeople';
import { formatTimeAgo } from '@/library/time/formatTime';

import { canChangeNote, type Note } from '../../domain/note';

export interface EarlierNoteRow {
  key: string;
  text: string;
  subtitle: string;
  face: { initial: string; tone: 'blush' | 'ink' };
  canChange: boolean;
}

export interface NotesView {
  newest: Note | null;
  newestIsMine: boolean;
  earlier: EarlierNoteRow[];
}

export function notesViewFor(notes: Note[], people: People, now: Date = new Date()): NotesView {
  const [newest = null, ...older] = notes;

  return {
    newest,
    newestIsMine: newest ? canChangeNote(newest, people.me.userId) : false,
    earlier: older.map(note => {
      const person = people.personOf(note.authorId);

      return {
        key: note.id,
        text: note.text,
        subtitle: `${people.youOrNameOf(note.authorId)}, ${formatTimeAgo(note.createdAt, now)}`,
        face: { initial: person?.initial ?? '?', tone: person?.faceTone ?? 'ink' },
        canChange: canChangeNote(note, people.me.userId),
      };
    }),
  };
}
