import { MOCK_FAMILY_ID } from './house';
import { dayOfAugust } from './mockDates';
import { DEV, MARA } from './people';

const LEDGER = [
  { id: 'entry-shop-4', title: 'Shop, 4 things', amountRupees: 1240, paidById: MARA.id, day: 31 },
  { id: 'entry-shop-19', title: 'Shop, 19 things', amountRupees: 2180, paidById: MARA.id, day: 24 },
  { id: 'entry-takeaway', title: 'Weekend takeaway', amountRupees: 860, paidById: DEV.id, day: 18 },
];

export const MOCK_MONEY_ENTRIES = LEDGER.map(entry => ({
  id: entry.id,
  familyId: MOCK_FAMILY_ID,
  title: entry.title,
  amountPaise: entry.amountRupees * 100,
  paidById: entry.paidById,
  owedPaise: (entry.amountRupees * 100) / 2,
  spentAt: dayOfAugust(entry.day),
  question: null,
}));

export const MOCK_SETTLEMENTS: { id: string; familyId: string }[] = [];

export const MOCK_ACTIVITY = LEDGER.map(entry => ({
  id: `activity-${entry.id}`,
  familyId: MOCK_FAMILY_ID,
  kind: entry.title.startsWith('Shop') ? 'shopFinished' : 'billLogged',
  actorId: entry.paidById,
  text: entry.title,
  createdAt: dayOfAugust(entry.day),
}));
