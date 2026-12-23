import { daysAgo } from './mockDates';
import { DEV, MARA, MARA_FULL_NAME } from './people';

export const MOCK_FAMILY_ID = 'ours';

export const MOCK_HOUSE_CODE = 'TAPE47';

export const MOCK_FAMILIES = [
  {
    id: MOCK_FAMILY_ID,
    name: 'Ours',
    code: MOCK_HOUSE_CODE,
    memberIds: [MARA.id, DEV.id],
    monthlyBudgetPaise: 800000,
    createdById: MARA.id,
    createdAt: daysAgo(3),
  },
];

export const MOCK_FAMILY_CODES = [
  {
    id: MOCK_HOUSE_CODE,
    familyId: MOCK_FAMILY_ID,
    familyName: 'Ours',
    createdByName: MARA_FULL_NAME,
    houseCreatedAt: daysAgo(3),
  },
];

export const MOCK_FAMILY_MEMBERS = [
  { id: MARA.id, name: MARA.name, initials: 'M', color: '#7E1F24', familyId: MOCK_FAMILY_ID },
  { id: DEV.id, name: DEV.name, initials: 'D', color: '#1F2B31', familyId: MOCK_FAMILY_ID },
];
