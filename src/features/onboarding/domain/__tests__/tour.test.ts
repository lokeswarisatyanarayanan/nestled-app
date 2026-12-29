import {
  messageOfTrack,
  nextLevel,
  noteIsFinished,
  TOUR_NOTE,
  TOUR_START,
  typedNote,
} from '../tour';

describe('tour', () => {
  it('types the note a letter at a time', () => {
    expect(typedNote({ ...TOUR_START, typedLetters: 8 })).toBe('Finished');
    expect(noteIsFinished({ ...TOUR_START, typedLetters: TOUR_NOTE.length })).toBe(true);
    expect(messageOfTrack(0, TOUR_START)).toBe('');
  });

  it('says it is running out with Low and Out, and plenty when neither is pressed', () => {
    expect([nextLevel(null), nextLevel('low'), nextLevel('out')]).toEqual(['low', 'out', null]);
    expect(messageOfTrack(1, TOUR_START)).toBe('Coffee');
    expect(messageOfTrack(1, { ...TOUR_START, level: 'low' })).toBe(
      'Coffee is low. It is on the list.',
    );
    expect(messageOfTrack(1, { ...TOUR_START, level: 'out' })).toBe(
      'Coffee is out. It is on the list.',
    );
  });

  it('splits the shop in rupees', () => {
    expect(messageOfTrack(2, TOUR_START)).toBe('You paid ₹1,240.');
    expect(messageOfTrack(2, { ...TOUR_START, coinIsSplit: true })).toBe(
      '₹620 each. Dev owes you.',
    );
  });
});
