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

  it('turns the reel through plenty, low and out', () => {
    expect([nextLevel(0), nextLevel(1), nextLevel(2)]).toEqual([1, 2, 0]);
    expect(messageOfTrack(1, { ...TOUR_START, level: 2 })).toBe(
      'Coffee is out. It is on the list now.',
    );
  });

  it('splits the shop in rupees', () => {
    expect(messageOfTrack(2, TOUR_START)).toBe('You paid ₹1,240.');
    expect(messageOfTrack(2, { ...TOUR_START, coinIsSplit: true })).toBe(
      '₹620 each. Dev owes you.',
    );
  });
});
