import { createMemoryDatabase, type MemoryDatabase } from '@/library/database/memoryDatabase';

import { leavingEndsTheShop, planShopFinish } from '../../domain/shopFinishPlan';
import { createCartItemsRepository } from '../cartItemsRepository';
import { toListItem } from '../cartItemsRepository';
import type {
  StoredCartItem,
  StoredInventoryItem,
  StoredShoppingTrip,
} from '../groceryCollections';
import { createGroceryWrites } from '../groceryWrites';
import { toKitchenItem } from '../inventoryItemsRepository';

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
    { id: 'ours_coffee', familyId: FAMILY_ID, name: 'Coffee', state: 'out' },
    { id: 'ours_milk', familyId: FAMILY_ID, name: 'Milk', state: 'low' },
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

describe('adding something that is already on the list', () => {
  const milk = { name: 'Milk', category: null, reason: null, isPicked: false, gettingById: null };

  it('keeps its quantity and memo, whoever adds it again', async () => {
    const database = createMemoryDatabase();
    const cartItems = createCartItemsRepository(database);
    await cartItems.addItems(FAMILY_ID, MARA, [milk]);
    await cartItems.setDetails('ours_milk', { quantity: 3, memo: 'the blue one' });

    await cartItems.addItems(FAMILY_ID, 'dev', [{ ...milk, name: 'milk' }]);

    const [onList] = await listOf(database);
    expect(onList).toMatchObject({ quantity: 3, memo: 'the blue one' });
  });

  it('changes nothing when the phone already knows it is on the list', async () => {
    const database = createMemoryDatabase();
    const cartItems = createCartItemsRepository(database);
    await cartItems.addItems(FAMILY_ID, MARA, [milk]);

    await cartItems.addItems(FAMILY_ID, 'dev', [{ ...milk, name: 'milk' }], ['Milk']);

    const [onList] = await listOf(database);
    expect(onList).toMatchObject({ name: 'Milk', addedById: MARA });
  });

  it('keeps them when the kitchen says it is out', async () => {
    const database = createMemoryDatabase();
    const cartItems = createCartItemsRepository(database);
    await cartItems.addItems(FAMILY_ID, MARA, [milk]);
    await cartItems.setDetails('ours_milk', { quantity: 2, memo: 'full fat' });

    await createGroceryWrites(database).markOut({
      familyId: FAMILY_ID,
      userId: 'dev',
      name: 'Milk',
      category: null,
      gettingById: null,
    });
    await createGroceryWrites(database).setKitchenLevel({
      familyId: FAMILY_ID,
      userId: 'dev',
      name: 'Milk',
      category: null,
      pressed: 'low',
      listItem: null,
    });

    const [onList] = await listOf(database);
    expect(onList).toMatchObject({ quantity: 2, memo: 'full fat', reason: 'low' });
  });

  it('saves a name with a slash under one id on both phones', async () => {
    const database = createMemoryDatabase();
    const cartItems = createCartItemsRepository(database);

    await cartItems.addItems(FAMILY_ID, MARA, [{ ...milk, name: 'Salt/Pepper' }]);
    await cartItems.addItems(FAMILY_ID, 'dev', [{ ...milk, name: 'salt/pepper' }]);

    const list = await listOf(database);
    expect(list.map(item => item.id)).toEqual(['ours_salt%2Fpepper']);
  });
});

describe('quantity, unit and memo', () => {
  it('starts a new item at one, with no unit and no memo', async () => {
    const database = createMemoryDatabase();
    await createCartItemsRepository(database).addItems(FAMILY_ID, MARA, [
      { name: 'Milk', category: null, reason: null, isPicked: false, gettingById: null },
    ]);

    const [milk] = await listOf(database);
    expect(milk).toMatchObject({ quantity: 1, unit: null, memo: null });
  });

  it('loads old documents that have none of the three', async () => {
    const database = createMemoryDatabase();
    database.seed('cartItems', [
      { id: 'ours_milk', familyId: FAMILY_ID, name: 'Milk', status: 'need', addedById: MARA },
      {
        id: 'ours_rice',
        familyId: FAMILY_ID,
        name: 'Rice',
        status: 'picked',
        addedById: MARA,
        quantity: 0,
        unit: '  ',
        memo: '',
      },
    ]);

    const list = await listOf(database);
    expect(list.map(item => [item.name, item.quantity, item.unit, item.memo]).sort()).toEqual([
      ['Milk', 1, null, null],
      ['Rice', 1, null, null],
    ]);
  });

  it('saves a new quantity and memo, and keeps them through an undo', async () => {
    const database = createMemoryDatabase();
    const cartItems = createCartItemsRepository(database);
    await cartItems.addItems(FAMILY_ID, MARA, [
      {
        name: 'Milk',
        category: null,
        reason: null,
        isPicked: false,
        gettingById: null,
        unit: 'packets',
      },
    ]);
    await cartItems.setDetails('ours_milk', { quantity: 2, memo: ' Blue packet ' });

    const [milk] = await listOf(database);
    expect(milk).toMatchObject({ quantity: 2, unit: 'packets', memo: 'Blue packet' });

    await cartItems.removeItems([milk.id]);
    await cartItems.putBack(FAMILY_ID, [milk]);
    expect((await listOf(database))[0]).toMatchObject({
      quantity: 2,
      unit: 'packets',
      memo: 'Blue packet',
    });
  });
});

describe('the kitchen check', () => {
  const press = async (
    database: MemoryDatabase,
    name: string,
    pressed: 'low' | 'out' | null,
    userId = MARA,
  ) => {
    const listItem = (await listOf(database)).find(item => item.name === name) ?? null;
    await createGroceryWrites(database).setKitchenLevel({
      familyId: FAMILY_ID,
      userId,
      name,
      category: null,
      pressed,
      listItem,
    });
  };

  it('puts a low thing on the list straight away, in the same batch', async () => {
    const database = seededDatabase();
    const notified = jest.fn();
    const stop = database.subscribeToQuery('cartItems', [], notified, jest.fn());
    await new Promise(resolve => setTimeout(resolve, 5));
    notified.mockClear();

    await press(database, 'Rice', 'low');
    stop();

    expect(notified).toHaveBeenCalledTimes(1);
    expect((await listOf(database)).map(item => [item.name, item.reason, item.quantity])).toEqual([
      ['Rice', 'low', 1],
    ]);
    expect((await kitchenOf(database)).find(item => item.name === 'Rice')?.level).toBe('low');
  });

  it('changes low to out without making a second row', async () => {
    const database = seededDatabase();
    await press(database, 'Rice', 'low');
    await press(database, 'Rice', 'out');

    expect((await listOf(database)).map(item => [item.id, item.reason])).toEqual([
      ['ours_rice', 'out'],
    ]);
    expect((await kitchenOf(database)).find(item => item.name === 'Rice')?.level).toBe('out');
  });

  it('takes it off the list again when the kitchen put it there and it is cleared', async () => {
    const database = seededDatabase();
    await press(database, 'Rice', 'out');
    await press(database, 'Rice', null);

    expect(await listOf(database)).toEqual([]);
    expect((await kitchenOf(database)).find(item => item.name === 'Rice')?.level).toBe('plenty');
  });

  it('never takes off something a person added, and keeps their details', async () => {
    const database = seededDatabase();
    const cartItems = createCartItemsRepository(database);
    await cartItems.addItems(FAMILY_ID, 'dev', [
      { name: 'Rice', category: null, reason: null, isPicked: false, gettingById: null },
    ]);
    await cartItems.setDetails('ours_rice', { quantity: 3 });

    await press(database, 'Rice', null);

    const [rice] = await listOf(database);
    expect(rice).toMatchObject({ name: 'Rice', quantity: 3, addedById: 'dev', reason: null });
  });

  it('tracks something new in the kitchen when it is marked from the list', async () => {
    const database = seededDatabase();
    await press(database, 'Birthday candles', 'out');

    const candles = (await kitchenOf(database)).find(item => item.name === 'Birthday candles');
    expect(candles?.level).toBe('out');
  });
});

describe('finishing a shop', () => {
  async function shopAndFinish(database: MemoryDatabase) {
    const writes = createGroceryWrites(database);
    const cartItems = createCartItemsRepository(database);
    await cartItems.addItems(FAMILY_ID, MARA, [
      { name: 'Coffee', category: null, reason: 'out', isPicked: true, gettingById: null },
      { name: 'Milk', category: null, reason: 'low', isPicked: false, gettingById: null },
      { name: 'Candles', category: null, reason: null, isPicked: true, gettingById: null },
      { name: 'Tape', category: null, reason: null, isPicked: false, gettingById: null },
    ]);
    await database.setDocument('shoppingTrips', 'trip', {
      familyId: FAMILY_ID,
      shopperId: MARA,
      isActive: true,
      startedAt: database.serverTime,
      finishedAt: null,
    });

    const plan = planShopFinish(await listOf(database));
    const notified = jest.fn();
    const stop = database.subscribeToQuery('cartItems', [], notified, jest.fn());
    await new Promise(resolve => setTimeout(resolve, 5));
    notified.mockClear();
    await writes.finishShop({
      familyId: FAMILY_ID,
      userId: MARA,
      boughtItems: plan.boughtItems,
      tripId: 'trip',
    });
    stop();
    return { plan, notified };
  }

  it('takes the ticked things off the list in one batch and leaves the rest', async () => {
    const database = seededDatabase();
    const { plan, notified } = await shopAndFinish(database);

    expect(notified).toHaveBeenCalledTimes(1);
    expect(plan.boughtItems.map(item => item.name).sort()).toEqual(['Candles', 'Coffee']);
    expect(plan.stayingItems.map(item => item.name).sort()).toEqual(['Milk', 'Tape']);
    expect((await listOf(database)).map(item => item.name).sort()).toEqual(['Milk', 'Tape']);
  });

  it('sets everything bought to plenty with the day it was bought', async () => {
    const database = seededDatabase();
    await shopAndFinish(database);

    const kitchen = await kitchenOf(database);
    const coffee = kitchen.find(item => item.name === 'Coffee');
    expect(coffee?.level).toBe('plenty');
    expect(coffee?.lastBoughtAt).toBeInstanceOf(Date);
    expect(kitchen.find(item => item.name === 'Candles')?.level).toBe('plenty');
    expect(kitchen.find(item => item.name === 'Milk')?.level).toBe('low');
  });

  it('ends the trip', async () => {
    const database = seededDatabase();
    await shopAndFinish(database);

    const [trip] = await documentsOf<StoredShoppingTrip>(database, 'shoppingTrips');
    expect(trip.isActive).toBe(false);
    expect(trip.finishedAt).toBeInstanceOf(Date);
  });
});

describe('leaving the shop', () => {
  async function openTrip(database: MemoryDatabase, isPicked: boolean) {
    await createCartItemsRepository(database).addItems(FAMILY_ID, MARA, [
      { name: 'Milk', category: null, reason: null, isPicked, gettingById: null },
    ]);
    await database.setDocument('shoppingTrips', 'trip', {
      familyId: FAMILY_ID,
      shopperId: MARA,
      isActive: true,
      startedAt: database.serverTime,
      finishedAt: null,
    });
    return listOf(database);
  }

  it('ends the shop when nothing is ticked', async () => {
    const database = createMemoryDatabase();
    const list = await openTrip(database, false);

    expect(leavingEndsTheShop(list)).toBe(true);
    await createGroceryWrites(database).endTrip('trip');

    const [trip] = await documentsOf<StoredShoppingTrip>(database, 'shoppingTrips');
    expect(trip.isActive).toBe(false);
  });

  it('keeps the shop open, with its ticks, when something is in the trolley', async () => {
    const database = createMemoryDatabase();
    const list = await openTrip(database, true);

    expect(leavingEndsTheShop(list)).toBe(false);

    const [trip] = await documentsOf<StoredShoppingTrip>(database, 'shoppingTrips');
    expect(trip.isActive).toBe(true);
    expect((await listOf(database))[0].isPicked).toBe(true);
  });
});

describe('marking something out', () => {
  it('marks it out in the kitchen and puts it on the list for whoever claimed it', async () => {
    const database = seededDatabase();

    await createGroceryWrites(database).claimItem({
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

describe('restocking from a receipt', () => {
  it('sets what was bought to plenty, takes it off the list and keeps new things', async () => {
    const database = seededDatabase();
    const writes = createGroceryWrites(database);

    await writes.restock({
      familyId: FAMILY_ID,
      userId: MARA,
      items: [
        { name: 'Milk', category: 'Dairy' },
        { name: 'Paper Napkins', category: null },
      ],
    });

    const kitchen = await kitchenOf(database);
    expect(kitchen.find(item => item.name === 'Milk')?.level).toBe('plenty');
    expect(kitchen.find(item => item.name === 'Milk')?.lastBoughtAt).toBeInstanceOf(Date);
    expect(kitchen.find(item => item.name === 'Paper Napkins')?.level).toBe('plenty');
    expect((await listOf(database)).map(item => item.name)).not.toContain('Milk');
  });
});
