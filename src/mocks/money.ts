import { MOCK_FAMILY_ID } from './house';
import { DEV, MARA } from './people';

const HOUR_ENTRIES_ARE_LOGGED = 18;

const LEDGER = [
  {
    id: 'entry-shop-4',
    title: 'Shop, 4 things',
    amountRupees: 1240,
    paidById: MARA.id,
    daysBack: 0,
  },
  {
    id: 'entry-shop-19',
    title: 'Shop, 19 things',
    amountRupees: 2180,
    paidById: MARA.id,
    daysBack: 7,
  },
  {
    id: 'entry-takeaway',
    title: 'Weekend takeaway',
    amountRupees: 860,
    paidById: DEV.id,
    daysBack: 13,
  },
];

function earlierThisMonth(daysBack: number): Date {
  const now = new Date();
  const day = Math.max(1, now.getDate() - daysBack);
  const hour = daysBack === 0 ? Math.max(0, now.getHours() - 1) : HOUR_ENTRIES_ARE_LOGGED;
  return new Date(now.getFullYear(), now.getMonth(), day, hour, 0, 0);
}

export const MOCK_MONEY_ENTRIES = LEDGER.map(entry => ({
  id: entry.id,
  familyId: MOCK_FAMILY_ID,
  title: entry.title,
  amountPaise: entry.amountRupees * 100,
  paidById: entry.paidById,
  owedPaise: (entry.amountRupees * 100) / 2,
  spentAt: earlierThisMonth(entry.daysBack),
  question: null,
  isUndone: false,
  createdAt: earlierThisMonth(entry.daysBack),
}));

export const MOCK_SETTLEMENTS: { id: string; familyId: string }[] = [];
