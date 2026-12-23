import { MOCK_FAMILY_ID } from './house';
import { minutesAgo } from './mockDates';
import { DEV } from './people';

export const MOCK_NOTES = [
  {
    id: 'note-coffee',
    familyId: MOCK_FAMILY_ID,
    authorId: DEV.id,
    text: 'Finished the coffee, sorry. Not surviving tomorrow.',
    createdAt: minutesAgo(24),
  },
];
