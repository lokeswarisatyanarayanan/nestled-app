import type { People } from '@/library/session/usePeople';

import type { Note } from '../../../domain/note';
import { notesViewFor } from '../notesView';

const mara = { userId: 'mara', name: 'Mara', initial: 'M', faceTone: 'blush' as const };
const dev = { userId: 'dev', name: 'Dev', initial: 'D', faceTone: 'ink' as const };

const people = {
  me: mara,
  other: dev,
  otherName: 'Dev',
  isMe: (userId: string | null | undefined) => userId === 'mara',
  personOf: (userId: string | null | undefined) =>
    userId === 'mara' ? mara : userId === 'dev' ? dev : null,
  nameOf: (userId: string | null | undefined) => (userId === 'mara' ? 'Mara' : 'Dev'),
  youOrNameOf: (userId: string | null | undefined) => (userId === 'mara' ? 'You' : 'Dev'),
} as unknown as People;

const now = new Date(2026, 7, 10, 12, 0);

function note(id: string, authorId: string, minutesBefore: number): Note {
  return {
    id,
    authorId,
    text: id,
    createdAt: new Date(now.getTime() - minutesBefore * 60_000),
  };
}

describe('notes view', () => {
  it('puts the newest note on the tape and the rest under Earlier', () => {
    const view = notesViewFor(
      [note('a', 'dev', 5), note('b', 'mara', 60), note('c', 'dev', 90)],
      people,
      now,
    );

    expect(view.newest?.id).toBe('a');
    expect(view.earlier.map(row => row.key)).toEqual(['b', 'c']);
  });

  it('offers edit and delete only on your own notes', () => {
    const view = notesViewFor(
      [note('a', 'dev', 5), note('b', 'mara', 60), note('c', 'dev', 90)],
      people,
      now,
    );

    expect(view.newestIsMine).toBe(false);
    expect(view.earlier.map(row => row.canChange)).toEqual([true, false]);
  });

  it('has nothing to show for an empty house', () => {
    expect(notesViewFor([], people, now)).toEqual({
      newest: null,
      newestIsMine: false,
      earlier: [],
    });
  });
});
