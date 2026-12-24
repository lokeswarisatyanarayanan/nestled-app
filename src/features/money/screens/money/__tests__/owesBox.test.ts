import type { Balance } from '../../../domain/balance';
import type { Settlement } from '../../../domain/settlement';
import { owesBoxFor } from '../owesBox';

const THEY_OWE: Balance = { amountPaise: 128000, direction: 'theyOwe' };
const YOU_OWE: Balance = { amountPaise: 128000, direction: 'youOwe' };
const EVEN: Balance = { amountPaise: 0, direction: 'even' };

const FOR_MARA = { userId: 'mara', otherName: 'Dev', waiting: null, isAllSquare: false };
const FOR_DEV = { userId: 'dev', otherName: 'Mara', waiting: null, isAllSquare: false };

const MARA_ASKED: Settlement = {
  id: 'ours_one',
  familyId: 'ours',
  month: '2026-08',
  amountPaise: 128000,
  askedById: 'mara',
  owesId: 'dev',
  status: 'asked',
  askedAt: new Date(2026, 7, 30),
};
const DEV_SAYS_PAID: Settlement = { ...MARA_ASKED, askedById: 'dev' };

describe('the box that says who owes', () => {
  it('lets the person who is owed ask to settle', () => {
    expect(owesBoxFor({ ...FOR_MARA, balance: THEY_OWE })).toMatchObject({
      title: 'Dev owes you',
      number: '₹1,280',
      youOwe: false,
      action: 'ask',
    });
  });

  it('lets the person who owes say it is paid', () => {
    expect(owesBoxFor({ ...FOR_DEV, balance: YOU_OWE })).toMatchObject({
      title: 'You owe Mara',
      number: '₹1,280',
      youOwe: true,
      action: 'paid',
    });
  });

  it('lets whoever started take it back and the other person have a look', () => {
    const maraWaits = owesBoxFor({ ...FOR_MARA, balance: THEY_OWE, waiting: MARA_ASKED });
    const devAnswers = owesBoxFor({ ...FOR_DEV, balance: YOU_OWE, waiting: MARA_ASKED });
    const devWaits = owesBoxFor({ ...FOR_DEV, balance: YOU_OWE, waiting: DEV_SAYS_PAID });
    const maraAnswers = owesBoxFor({ ...FOR_MARA, balance: THEY_OWE, waiting: DEV_SAYS_PAID });

    expect(maraWaits).toMatchObject({
      action: 'takeBack',
      text: 'You asked to settle. Waiting for Dev.',
    });
    expect(devAnswers).toMatchObject({ action: 'look', text: 'Mara asked to settle this.' });
    expect(devWaits).toMatchObject({
      action: 'takeBack',
      text: 'You said this is paid. Waiting for Mara.',
    });
    expect(maraAnswers).toMatchObject({ action: 'look', text: 'Dev says this is paid.' });
  });

  it('names the amount asked for when the bills changed since', () => {
    const changed: Balance = { amountPaise: 110000, direction: 'youOwe' };
    const box = owesBoxFor({ ...FOR_DEV, balance: changed, waiting: MARA_ASKED });

    expect(box).toMatchObject({ number: '₹1,100', text: 'Mara asked to settle ₹1,280.' });
  });

  it('says all square once both agree', () => {
    const box = owesBoxFor({ ...FOR_MARA, balance: EVEN, isAllSquare: true });

    expect(box).toMatchObject({ title: 'All square', isSettled: true, text: 'You both said yes.' });
  });

  it('says so when nobody owes', () => {
    const box = owesBoxFor({ ...FOR_MARA, balance: EVEN });

    expect(box).toMatchObject({ title: 'Nobody owes anything', number: null, action: null });
  });
});
