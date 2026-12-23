import { createMemoryDatabase } from '../memoryDatabase';
import { describeDatabaseContract } from './databaseContract';

describeDatabaseContract('memoryDatabase', () => createMemoryDatabase());

function settle(milliseconds = 5): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, milliseconds));
}

describe('memoryDatabase development options', () => {
  it('holds back the first snapshot while loading is slow', async () => {
    const database = createMemoryDatabase();
    database.setLoadingDelay(40);
    const snapshots: unknown[] = [];
    const stopListening = database.subscribeToQuery(
      'things',
      [],
      documents => snapshots.push(documents),
      () => undefined,
    );

    await settle(10);
    expect(snapshots).toEqual([]);
    await settle(50);
    expect(snapshots).toEqual([[]]);
    stopListening();
  });

  it('sends the failure to subscribers and rejects writes', async () => {
    const database = createMemoryDatabase();
    const errors: Error[] = [];
    database.subscribeToQuery(
      'things',
      [],
      () => undefined,
      error => errors.push(error),
    );
    await settle();

    database.setFailure(new Error('The shop has no signal'));

    expect(errors.map(error => error.message)).toEqual(['The shop has no signal']);
    await expect(database.setDocument('things', 'milk', { name: 'Milk' })).rejects.toThrow(
      'The shop has no signal',
    );

    database.setFailure(null);
    await expect(database.setDocument('things', 'milk', { name: 'Milk' })).resolves.toBeUndefined();
  });

  it('gives seeded documents to subscribers', async () => {
    const database = createMemoryDatabase();
    database.seed('things', [{ id: 'milk', familyId: 'ours', name: 'Milk' }]);

    expect(await database.getDocument('things', 'milk')).toEqual({
      id: 'milk',
      familyId: 'ours',
      name: 'Milk',
    });
  });

  it('refuses reads and writes the access rule does not allow, like the security rules', async () => {
    const database = createMemoryDatabase();
    database.seed('families', [{ id: 'ours', memberIds: ['mara', 'dev'] }]);
    database.setAccessRule(access => access.collection !== 'families');
    const errors: Error[] = [];
    const stopListening = database.subscribeToDocument(
      'families',
      'ours',
      () => undefined,
      error => errors.push(error),
    );
    await settle();
    stopListening();

    expect(errors).toHaveLength(1);
    await expect(database.getDocument('families', 'ours')).rejects.toMatchObject({
      code: 'PERMISSION_DENIED',
    });
    await expect(
      database.runBatch(batch => {
        batch.set('notes', 'one', { text: 'hello' });
        batch.update('families', 'ours', { memberIds: ['mara', 'dev', 'sam'] });
      }),
    ).rejects.toMatchObject({ code: 'PERMISSION_DENIED' });
    expect(await database.getDocument('notes', 'one')).toBeNull();

    database.setAccessRule(null);
    expect(await database.getDocument('families', 'ours')).toMatchObject({ id: 'ours' });
  });
});
