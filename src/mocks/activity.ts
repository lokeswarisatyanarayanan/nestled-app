import { MOCK_FAMILY_ID } from './house';
import { hoursAgo, minutesAgo } from './mockDates';
import { DEV, MARA } from './people';

export const MOCK_ACTIVITY = [
  {
    id: 'activity-note',
    familyId: MOCK_FAMILY_ID,
    kind: 'note',
    actorId: DEV.id,
    text: 'posted a note',
    detail: '“Finished the coffee, sorry. Not surviving tomorrow.”',
    createdAt: minutesAgo(24),
  },
  {
    id: 'activity-handled',
    familyId: MOCK_FAMILY_ID,
    kind: 'handled',
    actorId: MARA.id,
    text: 'is getting the oat milk',
    detail: 'It is off your plate.',
    createdAt: hoursAgo(3),
  },
  {
    id: 'activity-money',
    familyId: MOCK_FAMILY_ID,
    kind: 'money',
    actorId: MARA.id,
    text: 'finished a shop',
    detail: '₹1,240, split 50/50. Each half is ₹620.',
    createdAt: hoursAgo(5),
  },
];
