import {
  addFieldLabel,
  boardSections,
  homeTitleFor,
  kitchenLineFor,
  lastNoteFor,
  namesLine,
  owesRowFor,
  setupStepsLeft,
  settleToAnswerTitle,
  shopperLineFor,
  spentLineFor,
  toGetRowFor,
} from '../homeRows';

describe('home rows', () => {
  it('greets by name and says who is at the shop', () => {
    expect(homeTitleFor('Evening', 'Mara')).toBe('Evening, Mara');
    expect(shopperLineFor('Dev')).toBe('Dev is at the shop');
    expect(shopperLineFor(null)).toBeUndefined();
  });

  it('names two and counts the rest', () => {
    expect(namesLine(['Bread'])).toBe('Bread');
    expect(namesLine(['Candles', 'Bread'])).toBe('Candles and Bread');
    expect(namesLine(['Candles', 'Bread', 'Milk', 'Tea', 'Rice'])).toBe(
      'Candles, Bread and 3 more',
    );
  });

  it('words the to get row with the newest names and the count', () => {
    expect(toGetRowFor(['Candles', 'Bread', 'Milk', 'Tea', 'Rice'])).toEqual({
      title: 'To get',
      subtitle: 'Candles, Bread and 3 more',
      value: '5',
    });
    expect(toGetRowFor([])).toEqual({
      title: 'To get',
      subtitle: 'Nothing right now',
      value: undefined,
    });
  });

  it('words the kitchen row', () => {
    expect(kitchenLineFor({ outNames: ['Coffee'], lowCount: 3 })).toBe('Coffee is out, 3 low');
    expect(kitchenLineFor({ outNames: ['Coffee', 'Rice'], lowCount: 0 })).toBe(
      'Coffee and Rice are out',
    );
    expect(kitchenLineFor({ outNames: [], lowCount: 2 })).toBe('2 low');
    expect(kitchenLineFor({ outNames: [], lowCount: 0 })).toBe('All fine');
  });

  it('words who owes, each side their own way', () => {
    expect(owesRowFor('theyOwe', 128000, 'Dev')).toEqual({
      title: 'Dev owes you',
      value: '₹1,280',
    });
    expect(owesRowFor('youOwe', 128000, 'Mara')).toEqual({
      title: 'You owe Mara',
      value: '₹1,280',
    });
    expect(owesRowFor('even', 0, 'Dev')).toEqual({ title: 'Nobody owes' });
  });

  it('words what was spent against the month', () => {
    expect(spentLineFor(428000, 4000000)).toBe('₹4,280 of ₹40,000');
    expect(spentLineFor(428000, 0)).toBe('No plan yet');
  });

  it('labels the add field for whoever is at the shop', () => {
    expect(addFieldLabel(null)).toBe('Add to the list');
    expect(addFieldLabel('Dev')).toBe('Add before Dev pays');
  });

  it('offers a reply to their note and a new one after yours', () => {
    expect(
      lastNoteFor({
        note: { text: 'We need milk', isMine: false, authorName: 'Dev', ago: '24 min ago' },
        otherName: 'Dev',
      }),
    ).toEqual({
      title: 'Last note',
      text: 'We need milk',
      by: 'Dev, 24 min ago',
      word: 'Reply',
      opensNotes: true,
    });
    expect(
      lastNoteFor({
        note: { text: 'Bins', isMine: true, authorName: 'Mara', ago: 'now' },
        otherName: 'Dev',
      }),
    ).toMatchObject({ by: 'You, now', word: 'Write' });
  });

  it('invites a first note when there is none', () => {
    expect(lastNoteFor({ note: null, otherName: 'Dev' })).toEqual({
      title: 'Notes',
      text: 'Leave a note',
      by: 'Dev will see it here',
      word: 'Write',
      opensNotes: false,
    });
    expect(lastNoteFor({ note: null, otherName: null }).by).toBe('They will see it here');
  });
});

describe('finish setting up', () => {
  it('shows until the month and the kitchen are done', () => {
    expect(setupStepsLeft({ hasMonthPlan: false, kitchenHasItems: false })).toEqual([
      'month',
      'kitchen',
    ]);
    expect(setupStepsLeft({ hasMonthPlan: true, kitchenHasItems: false })).toEqual(['kitchen']);
    expect(setupStepsLeft({ hasMonthPlan: true, kitchenHasItems: true })).toEqual([]);
  });
});

describe('home layout', () => {
  it('starts with the add field, the note, then shopping and money', () => {
    expect(boardSections({ isAlone: false, settleIsWaiting: false, hasSetupLeft: false })).toEqual([
      'add',
      'note',
      'shopping',
      'money',
    ]);
  });

  it('puts anything that needs an answer above all of that', () => {
    expect(boardSections({ isAlone: true, settleIsWaiting: true, hasSetupLeft: false })).toEqual([
      'settle',
      'solo',
      'add',
      'note',
      'shopping',
      'money',
    ]);
  });

  it('puts finish setting up above shopping while something is left', () => {
    expect(boardSections({ isAlone: false, settleIsWaiting: false, hasSetupLeft: true })).toEqual([
      'add',
      'note',
      'setup',
      'shopping',
      'money',
    ]);
  });

  it('words a settle request by who owes', () => {
    expect(settleToAnswerTitle({ askerName: 'Mara', askerOwes: false, amount: '₹1,280' })).toBe(
      'Mara asked to settle ₹1,280',
    );
    expect(settleToAnswerTitle({ askerName: 'Dev', askerOwes: true, amount: '₹1,280' })).toBe(
      'Dev says ₹1,280 is paid',
    );
  });
});
