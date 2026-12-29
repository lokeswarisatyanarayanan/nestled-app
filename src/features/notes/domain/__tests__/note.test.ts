import {
  canChangeNote,
  lettersLeftLine,
  NOTE_MAXIMUM_LENGTH,
  NOTES_SHOWN,
  notesToShow,
  tidyNoteText,
  type Note,
} from '../note';

function noteAt(minute: number, authorId = 'mara'): Note {
  return {
    id: `note-${minute}`,
    authorId,
    text: `Note ${minute}`,
    createdAt: new Date(2026, 7, 1, 10, minute),
  };
}

describe('note rules', () => {
  it('allows 40 letters on the label', () => {
    expect(NOTE_MAXIMUM_LENGTH).toBe(40);
    expect(lettersLeftLine('')).toBe('40 letters left on the label');
    expect(lettersLeftLine('x'.repeat(39))).toBe('1 letter left on the label');
  });

  it('trims a note and never lets it run past the label', () => {
    expect(tidyNoteText('  Bin night.  ')).toBe('Bin night.');
    expect(tidyNoteText('x'.repeat(80))).toHaveLength(NOTE_MAXIMUM_LENGTH);
  });

  it('shows the newest note first', () => {
    const shown = notesToShow([noteAt(1), noteAt(30), noteAt(12)]);

    expect(shown.map(note => note.id)).toEqual(['note-30', 'note-12', 'note-1']);
  });

  it('shows 20 notes at most and keeps the newest ones', () => {
    const notes = Array.from({ length: 25 }, (_, minute) => noteAt(minute));
    const shown = notesToShow(notes);

    expect(shown).toHaveLength(NOTES_SHOWN);
    expect(shown[0]?.id).toBe('note-24');
    expect(shown[NOTES_SHOWN - 1]?.id).toBe('note-5');
  });

  it('lets a person change only their own notes', () => {
    expect(canChangeNote(noteAt(1, 'mara'), 'mara')).toBe(true);
    expect(canChangeNote(noteAt(1, 'dev'), 'mara')).toBe(false);
  });
});
