import { boardNoteId, lettersLeftLine, NOTE_MAXIMUM_LENGTH, tidyNoteText } from '../note';

describe('note rules', () => {
  it('counts the letters left on the label', () => {
    expect(lettersLeftLine('')).toBe('60 letters left on the label');
    expect(lettersLeftLine('Finished the coffee, sorry. Not surviving tomorrow.')).toBe(
      '9 letters left on the label',
    );
    expect(lettersLeftLine('x'.repeat(59))).toBe('1 letter left on the label');
  });

  it('trims a note and never lets it run past the label', () => {
    expect(tidyNoteText('  Bin night.  ')).toBe('Bin night.');
    expect(tidyNoteText('x'.repeat(80))).toHaveLength(NOTE_MAXIMUM_LENGTH);
  });

  it('keeps one note for each house', () => {
    expect(boardNoteId('ours')).toBe('ours_board');
  });
});
