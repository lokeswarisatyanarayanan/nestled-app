import { MOCK_FAMILY_ID } from './house';
import { daysAgo, minutesAgo } from './mockDates';
import { DEV, MARA } from './people';

export const MOCK_NOTES = [
  {
    id: 'note-coffee',
    familyId: MOCK_FAMILY_ID,
    authorId: DEV.id,
    text: 'Finished the coffee, sorry.',
    createdAt: minutesAgo(24),
  },
  {
    id: 'note-bin-night',
    familyId: MOCK_FAMILY_ID,
    authorId: MARA.id,
    text: 'Bin night. Whoever is home first?',
    createdAt: daysAgo(1),
  },
  {
    id: 'note-plumber',
    familyId: MOCK_FAMILY_ID,
    authorId: DEV.id,
    text: 'Plumber comes at ten.',
    createdAt: daysAgo(3),
  },
  {
    id: 'note-parcel',
    familyId: MOCK_FAMILY_ID,
    authorId: MARA.id,
    text: 'Your parcel is with the neighbour.',
    createdAt: daysAgo(4),
  },
];
