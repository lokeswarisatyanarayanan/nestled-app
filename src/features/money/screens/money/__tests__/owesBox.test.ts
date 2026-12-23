import type { Settlement } from '../../../domain/settlement';
import { owesBoxFor } from '../owesBox';

const NAMES = { userId: 'mara', otherName: 'Dev', askerName: 'Mara', monthName: 'August' };

const ASKED: Settlement = {
  id: 'ours_2026-08',
  familyId: 'ours',
  month: '2026-08',
  amountPaise: 128000,
  askedById: 'mara',
  status: 'asked',
  askedAt: new Date(2026, 7, 30),
};

describe('the box that says who owes', () => {
  it('lets the person who is owed ask to settle', () => {
    const box = owesBoxFor({
      ...NAMES,
      balance: { amountPaise: 128000, direction: 'theyOwe' },
      settlement: null,
    });

    expect(box).toMatchObject({ title: 'Dev owes you', number: '₹1,280', action: 'ask' });
  });

  it('stays calm for the person who owes, without an ask button', () => {
    const box = owesBoxFor({
      ...NAMES,
      userId: 'dev',
      otherName: 'Mara',
      balance: { amountPaise: 128000, direction: 'youOwe' },
      settlement: null,
    });

    expect(box).toMatchObject({ title: 'You owe Mara', tone: 'soft', action: null });
  });

  it('lets the asker take it back and the other person have a look', () => {
    const forAsker = owesBoxFor({
      ...NAMES,
      balance: { amountPaise: 128000, direction: 'theyOwe' },
      settlement: ASKED,
    });
    const forOther = owesBoxFor({
      ...NAMES,
      userId: 'dev',
      otherName: 'Mara',
      balance: { amountPaise: 128000, direction: 'youOwe' },
      settlement: ASKED,
    });

    expect(forAsker).toMatchObject({
      action: 'takeBack',
      tone: 'soft',
      text: 'You asked to settle. Waiting for Dev to say yes.',
    });
    expect(forOther).toMatchObject({
      action: 'look',
      tone: 'needsYou',
      text: 'Mara asked to settle this.',
    });
  });

  it('is stamped once both agree', () => {
    const box = owesBoxFor({
      ...NAMES,
      balance: { amountPaise: 0, direction: 'even' },
      settlement: { ...ASKED, status: 'agreed' },
    });

    expect(box).toMatchObject({ title: 'August', isSettled: true, text: 'You both said yes.' });
  });

  it('says so when nobody owes', () => {
    const box = owesBoxFor({
      ...NAMES,
      balance: { amountPaise: 0, direction: 'even' },
      settlement: null,
    });

    expect(box).toMatchObject({ title: 'Nobody owes anything', number: null, action: null });
  });
});
