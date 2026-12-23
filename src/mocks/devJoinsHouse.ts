import { memoryDatabase } from '@/library/database/memoryDatabase';

import { DEV, MARA } from './people';

interface StoredMember {
  familyId: string;
}

interface StoredFamily {
  memberIds: string[];
}

export type DevJoinsResult = 'joined' | 'alreadyThere' | 'noHouse';

export async function devJoinsHouse(): Promise<DevJoinsResult> {
  const maraMember = await memoryDatabase.getDocument<StoredMember>('familyMembers', MARA.id);
  if (!maraMember) return 'noHouse';

  const family = await memoryDatabase.getDocument<StoredFamily>('families', maraMember.familyId);
  if (!family) return 'noHouse';
  if (family.memberIds.includes(DEV.id)) return 'alreadyThere';

  await memoryDatabase.runBatch(batch => {
    batch.update('families', family.id, { memberIds: [...family.memberIds, DEV.id] });
    batch.set('familyMembers', DEV.id, {
      name: DEV.name,
      initials: 'D',
      color: '#1F2B31',
      familyId: family.id,
    });
  });

  return 'joined';
}
