import type { Database, StoredDocument } from '../databaseTypes';

interface Thing {
  familyId: string;
  name: string;
  boughtAt?: Date;
  details?: { tags: string[] };
}

type Things = StoredDocument<Thing>[];

function settle(): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, 5));
}

function listen(database: Database, familyId: string) {
  const snapshots: Things[] = [];
  const errors: Error[] = [];
  const stopListening = database.subscribeToQuery<Thing>(
    'things',
    [{ field: 'familyId', equals: familyId }],
    documents => snapshots.push(documents),
    error => errors.push(error),
  );
  return { snapshots, errors, stopListening };
}

export function describeDatabaseContract(
  name: string,
  createDatabase: () => Promise<Database> | Database,
): void {
  describe(`${name} follows the database contract`, () => {
    let database: Database;

    beforeEach(async () => {
      database = await createDatabase();
    });

    it('returns null for a missing document', async () => {
      expect(await database.getDocument<Thing>('things', 'missing')).toBeNull();
    });

    it('reads back what was set, with its id', async () => {
      await database.setDocument('things', 'milk', { familyId: 'ours', name: 'Milk' });

      expect(await database.getDocument<Thing>('things', 'milk')).toEqual({
        id: 'milk',
        familyId: 'ours',
        name: 'Milk',
      });
    });

    it('returns dates as Date', async () => {
      const boughtAt = new Date('2026-08-31T10:00:00.000Z');
      await database.setDocument('things', 'milk', { familyId: 'ours', name: 'Milk', boughtAt });

      const stored = await database.getDocument<Thing>('things', 'milk');

      expect(stored?.boughtAt).toBeInstanceOf(Date);
      expect(stored?.boughtAt?.getTime()).toBe(boughtAt.getTime());
    });

    it('fills a server time with a Date, and the same one across a batch', async () => {
      const before = Date.now() - 1000;
      await database.runBatch(batch => {
        batch.set('things', 'milk', {
          familyId: 'ours',
          name: 'Milk',
          boughtAt: database.serverTime,
        });
        batch.set('things', 'bread', {
          familyId: 'ours',
          name: 'Bread',
          boughtAt: database.serverTime,
        });
      });

      const milk = await database.getDocument<Thing>('things', 'milk');
      const bread = await database.getDocument<Thing>('things', 'bread');

      expect(milk?.boughtAt).toBeInstanceOf(Date);
      expect(milk?.boughtAt?.getTime()).toBeGreaterThan(before);
      expect(milk?.boughtAt?.getTime()).toBe(bread?.boughtAt?.getTime());
    });

    it('never shows a subscriber an empty server time', async () => {
      const { snapshots, stopListening } = listen(database, 'ours');
      await settle();

      database.setDocument('things', 'milk', {
        familyId: 'ours',
        name: 'Milk',
        boughtAt: database.serverTime,
      });
      await settle();

      snapshots.flat().forEach(thing => expect(thing.boughtAt).toBeInstanceOf(Date));
      expect(snapshots.at(-1)).toHaveLength(1);
      stopListening();
    });

    it('rejects undefined values', async () => {
      await expect(
        database.setDocument('things', 'milk', { familyId: 'ours', name: undefined }),
      ).rejects.toBeInstanceOf(Error);
    });

    it('copies objects on the way in and on the way out', async () => {
      const details = { tags: ['cold'] };
      await database.setDocument('things', 'milk', { familyId: 'ours', name: 'Milk', details });
      details.tags.push('changed after writing');

      const firstRead = await database.getDocument<Thing>('things', 'milk');
      firstRead?.details?.tags.push('changed after reading');
      const secondRead = await database.getDocument<Thing>('things', 'milk');

      expect(secondRead?.details?.tags).toEqual(['cold']);
    });

    it('replaces on set and keeps other fields on merge', async () => {
      await database.setDocument('things', 'milk', { familyId: 'ours', name: 'Milk' });
      await database.setDocument('things', 'milk', { name: 'Oat milk' }, { merge: true });
      expect(await database.getDocument<Thing>('things', 'milk')).toEqual({
        id: 'milk',
        familyId: 'ours',
        name: 'Oat milk',
      });

      await database.setDocument('things', 'milk', { name: 'Milk' });
      expect(await database.getDocument<Thing>('things', 'milk')).toEqual({
        id: 'milk',
        name: 'Milk',
      });
    });

    it('fails to update a missing document', async () => {
      await expect(
        database.updateDocument('things', 'missing', { name: 'Milk' }),
      ).rejects.toBeInstanceOf(Error);
    });

    it('filters by equality only on the fields given', async () => {
      await database.setDocument('things', 'milk', { familyId: 'ours', name: 'Milk' });
      await database.setDocument('things', 'bread', { familyId: 'theirs', name: 'Bread' });
      const { snapshots, stopListening } = listen(database, 'ours');
      await settle();

      expect(snapshots.at(-1)?.map(thing => thing.id)).toEqual(['milk']);
      stopListening();
    });

    it('sends an empty first snapshot when nothing matches', async () => {
      const { snapshots, stopListening } = listen(database, 'ours');
      await settle();

      expect(snapshots).toEqual([[]]);
      stopListening();
    });

    it('tells subscribers about a local change straight away', async () => {
      const { snapshots, stopListening } = listen(database, 'ours');
      await settle();

      database.setDocument('things', 'milk', { familyId: 'ours', name: 'Milk' });
      await settle();

      expect(snapshots.at(-1)?.map(thing => thing.name)).toEqual(['Milk']);
      stopListening();
    });

    it('tells a document subscriber when it appears and when it goes', async () => {
      const seen: (string | null)[] = [];
      const stopListening = database.subscribeToDocument<Thing>(
        'things',
        'milk',
        document => seen.push(document ? document.name : null),
        () => undefined,
      );
      await settle();

      await database.setDocument('things', 'milk', { familyId: 'ours', name: 'Milk' });
      await settle();
      await database.deleteDocument('things', 'milk');
      await settle();

      expect(seen).toEqual([null, 'Milk', null]);
      stopListening();
    });

    it('applies a batch fully and tells subscribers once', async () => {
      await database.setDocument('things', 'milk', { familyId: 'ours', name: 'Milk' });
      const { snapshots, stopListening } = listen(database, 'ours');
      await settle();
      const snapshotsBefore = snapshots.length;

      await database.runBatch(batch => {
        batch.delete('things', 'milk');
        batch.set('things', 'bread', { familyId: 'ours', name: 'Bread' });
        batch.set('things', 'rice', { familyId: 'ours', name: 'Rice' });
      });
      await settle();

      expect(snapshots.length).toBe(snapshotsBefore + 1);
      expect(
        snapshots
          .at(-1)
          ?.map(thing => thing.id)
          .sort(),
      ).toEqual(['bread', 'rice']);
      stopListening();
    });

    it('applies nothing when one write in a batch fails', async () => {
      await database.setDocument('things', 'milk', { familyId: 'ours', name: 'Milk' });

      await expect(
        database.runBatch(batch => {
          batch.set('things', 'bread', { familyId: 'ours', name: 'Bread' });
          batch.update('things', 'missing', { name: 'Nothing' });
        }),
      ).rejects.toBeInstanceOf(Error);

      expect(await database.getDocument<Thing>('things', 'bread')).toBeNull();
      expect(await database.getDocument<Thing>('things', 'milk')).not.toBeNull();
    });

    it('stops telling a subscriber after it stops listening', async () => {
      const { snapshots, stopListening } = listen(database, 'ours');
      await settle();
      stopListening();

      await database.setDocument('things', 'milk', { familyId: 'ours', name: 'Milk' });
      await settle();

      expect(snapshots).toEqual([[]]);
    });
  });
}
