import type { AuthUser } from '@/library/auth/authTypes';
import { memoryAuthClient } from '@/library/auth/memoryAuthClient';
import { memoryDatabase } from '@/library/database/memoryDatabase';

import { MOCK_FAMILY_ID, MOCK_HOUSE_CODE } from '../house';
import { MARA } from '../people';
import { seedMemoryDatabase } from '../seedMemoryDatabase';

function settle(): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, 5));
}

describe('seedMemoryDatabase', () => {
  beforeEach(() => {
    seedMemoryDatabase();
  });

  it('puts the design list in the house, with ids made from the house and the name', async () => {
    const snapshots: { id: string; name: string }[][] = [];
    const stopListening = memoryDatabase.subscribeToQuery<{ name: string }>(
      'cartItems',
      [{ field: 'familyId', equals: MOCK_FAMILY_ID }],
      documents => snapshots.push(documents),
      () => undefined,
    );
    await settle();
    stopListening();

    expect(snapshots[0].map(item => item.id).sort()).toEqual([
      'ours_birthday candles',
      'ours_bread',
      'ours_coffee',
      'ours_dishwash',
      'ours_milk',
    ]);
  });

  it('makes the house findable by its code and gives both people a membership', async () => {
    const code = await memoryDatabase.getDocument<{ familyId: string }>(
      'familyCodes',
      MOCK_HOUSE_CODE,
    );
    const mara = await memoryDatabase.getDocument<{ familyId: string }>('familyMembers', 'mara');
    const dev = await memoryDatabase.getDocument<{ familyId: string }>('familyMembers', 'dev');

    expect(code?.familyId).toBe(MOCK_FAMILY_ID);
    expect(mara?.familyId).toBe(MOCK_FAMILY_ID);
    expect(dev?.familyId).toBe(MOCK_FAMILY_ID);
  });

  it('starts signed in as Mara', async () => {
    const seen: (AuthUser | null)[] = [];
    const stopListening = memoryAuthClient.subscribeToUser(
      user => seen.push(user),
      () => undefined,
    );
    await settle();
    stopListening();

    expect(seen).toEqual([MARA]);
  });

  it('can be seeded again without doubling anything', async () => {
    seedMemoryDatabase();
    const snapshots: unknown[][] = [];
    const stopListening = memoryDatabase.subscribeToQuery(
      'inventoryItems',
      [{ field: 'familyId', equals: MOCK_FAMILY_ID }],
      documents => snapshots.push(documents),
      () => undefined,
    );
    await settle();
    stopListening();

    expect(snapshots[0]).toHaveLength(7);
  });
});
