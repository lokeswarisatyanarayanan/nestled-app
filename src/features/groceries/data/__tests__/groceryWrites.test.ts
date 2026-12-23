import { createMemoryDatabase, type MemoryDatabase } from '@/library/database/memoryDatabase';

import { planPutAway } from '../../domain/putAwayPlan';
import { createCartItemsRepository } from '../cartItemsRepository';
import { toListItem } from '../cartItemsRepository';
import type {
  StoredCartItem,
  StoredInventoryItem,
  StoredShoppingTrip,
} from '../groceryCollections';
import { createGroceryWrites } from '../groceryWrites';
import { createInventoryItemsRepository, toKitchenItem } from '../inventoryItemsRepository';

jest.mock('@/library/database/database', () => ({
  database: jest.requireActual('@/library/database/memoryDatabase').createMemoryDatabase(),
}));

const FAMILY_ID = 'ours';
const MARA = 'mara';

function documentsOf<Fields>(database: MemoryDatabase, collection: string) {
  return new Promise<(Fields & { id: string })[]>((resolve, reject) => {
    const stop = database.subscribeToQuery<Fields>(
      collection,
      [{ field: 'familyId', equals: FAMILY_ID }],
      documents => {
        resolve(documents);
        setTimeout(() => stop(), 0);
      },
      reject,
    );
  });
}

async function listOf(database: MemoryDatabase) {
  return (await documentsOf<StoredCartItem>(database, 'cartItems')).map(toListItem);
}

async function kitchenOf(database: MemoryDatabase) {
  return (await documentsOf<StoredInventoryItem>(database, 'inventoryItems')).map(toKitchenItem);
}

function seededDatabase(): MemoryDatabase {
  const database = createMemoryDatabase();
  database.seed('inventoryItems', [
    { id: 'ours_coffee beans', familyId: FAMILY_ID, name: 'Coffee beans', state: 'out' },
    { id: 'ours_oat milk', familyId: FAMILY_ID, name: 'Oat milk', state: 'low' },
    { id: 'ours_rice', familyId: FAMILY_ID, name: 'Rice', state: 'plenty' },
  ]);
  return database;
}

describe('adding to the list', () => {
  it('makes one row when the same thing is added twice, by either person', async () => {
    const database = createMemoryDatabase();
    const cartItems = createCartItemsRepository(database);
    const milk = { category: null, reason: null, isPicked: false, gettingById: null };

    await cartItems.addItems(FAMILY_ID, MARA, [{ ...milk, name: 'Milk' }]);
    await cartItems.addItems(FAMILY_ID, 'dev', [{ ...milk, name: ' milk ' }]);
    await cartItems.addItems(FAMILY_ID, 'dev', [{ ...milk, name: 'பால்' }]);

    const list = await listOf(database);
    expect(list.map(item => item.id).sort()).toEqual(['ours_milk', 'ours_பால்']);
  });
});

describe('putting the sweep on the list', () => {
  it('adds what is low or out and drops what went back to plenty, in one batch', async () => {
    const database = seededDatabase();
    database.seed('cartItems', [
      {
        id: 'ours_rice',
        familyId: FAMILY_ID,
        name: 'Rice',
        status: 'need',
        reason: 'low',
        addedById: MARA,
      },
      {
        id: 'ours_birthday candles',
        familyId: FAMILY_ID,
        name: 'Birthday candles',
        status: 'need',
        reason: null,
        addedById: MARA,
      },
    ]);
    const notified = jest.fn();
    const stop = database.subscribeToQuery('cartItems', [], notified, jest.fn());
    await new Promise(resolve => setTimeout(resolve, 5));
    notified.mockClear();

    await createGroceryWrites(database).putSweepOnList({
      familyId: FAMILY_ID,
      userId: MARA,
      kitchenItems: await kitchenOf(database),
      listItems: await listOf(database),
    });
    stop();

    const list = await listOf(database);
    expect(notified).toHaveBeenCalledTimes(1);
    expect(list.map(item => [item.name, item.reason]).sort()).toEqual([
      ['Birthday candles', null],
      ['Coffee beans', 'out'],
      ['Oat milk', 'low'],
    ]);
  });
});

describe('finishing a shop', () => {
  async function shopAndPutAway(database: MemoryDatabase) {
    const writes = createGroceryWrites(database);
    const cartItems = createCartItemsRepository(database);
    await writes.putSweepOnList({
      familyId: FAMILY_ID,
      userId: MARA,
      kitchenItems: await kitchenOf(database),
      listItems: [],
    });
    await cartItems.addItems(FAMILY_ID, MARA, [
      { name: 'Candles', category: null, reason: null, isPicked: true, gettingById: null },
      { name: 'Tape', category: null, reason: null, isPicked: true, gettingById: null },
    ]);
    await cartItems.setPicked('ours_coffee beans', true);
    await database.setDocument('shoppingTrips', 'trip', {
      familyId: FAMILY_ID,
      shopperId: MARA,
      isActive: true,
      startedAt: database.serverTime,
      finishedAt: null,
    });

    const listItems = await listOf(database);
    const plan = planPutAway(
      listItems,
      ['ours_coffee beans', 'ours_candles'],
      (await kitchenOf(database)).map(item => item.name),
    );
    await writes.putAway({ familyId: FAMILY_ID, userId: MARA, plan, tripId: 'trip' });
    return plan;
  }

  it('takes bought things off the list and leaves the rest as still needed', async () => {
    const database = seededDatabase();
    await shopAndPutAway(database);

    const list = await listOf(database);
    expect(list.map(item => item.name).sort()).toEqual(['Oat milk', 'Tape']);
    expect(list.every(item => !item.isPicked)).toBe(true);
  });

  it('sets bought kitchen things back to plenty and leaves one-trip things out of the kitchen', async () => {
    const database = seededDatabase();
    const plan = await shopAndPutAway(database);

    const kitchen = await kitchenOf(database);
    const coffee = kitchen.find(item => item.name === 'Coffee beans');
    expect(plan.boughtItems).toHaveLength(2);
    expect(coffee?.level).toBe('plenty');
    expect(coffee?.lastBoughtAt).toBeInstanceOf(Date);
    expect(kitchen.find(item => item.name === 'Oat milk')?.level).toBe('low');
    expect(kitchen.map(item => item.name)).not.toContain('Candles');
  });

  it('ends the trip', async () => {
    const database = seededDatabase();
    await shopAndPutAway(database);

    const [trip] = await documentsOf<StoredShoppingTrip>(database, 'shoppingTrips');
    expect(trip.isActive).toBe(false);
    expect(trip.finishedAt).toBeInstanceOf(Date);
  });
});

describe('marking something out', () => {
  it('marks it out in the kitchen and puts it on the list for whoever claimed it', async () => {
    const database = seededDatabase();
    const inventoryItems = createInventoryItemsRepository(database);
    await inventoryItems.setLevel('ours_rice', MARA, 'plenty');

    await createGroceryWrites(database).markOut({
      familyId: FAMILY_ID,
      userId: 'dev',
      name: 'rice',
      category: 'Pantry',
      gettingById: 'dev',
    });

    const rice = (await listOf(database)).find(item => item.id === 'ours_rice');
    expect(rice).toMatchObject({ reason: 'out', gettingById: 'dev', isPicked: false });
    expect((await kitchenOf(database)).find(item => item.id === 'ours_rice')?.level).toBe('out');
  });
});
