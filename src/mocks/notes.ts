import { MOCK_FAMILY_ID } from './house';
import { minutesAgo } from './mockDates';
import { DEV } from './people';

export const MOCK_NOTES = [
  {
    id: `${MOCK_FAMILY_ID}_board`,
    familyId: MOCK_FAMILY_ID,
    authorId: DEV.id,
    text: 'Finished the coffee, sorry. Not surviving tomorrow.',
    createdAt: minutesAgo(24),
  },
];
