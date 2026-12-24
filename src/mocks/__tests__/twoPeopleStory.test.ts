import { accountRepository } from '@/features/account/data/accountRepository';
import {
  cartItemsRepository,
  groceryWrites,
  inventoryItemsRepository,
  shoppingTripsRepository,
} from '@/features/groceries/data/groceryData';
import type { KitchenItem } from '@/features/groceries/domain/KitchenItem';
import type { ListItem } from '@/features/groceries/domain/ListItem';
import { planShopFinish } from '@/features/groceries/domain/shopFinishPlan';
import type { ShoppingTrip } from '@/features/groceries/domain/ShoppingTrip';
import { houseRepository } from '@/features/house/data/houseRepository';
import type { House } from '@/features/house/domain/House';
import { reasonOf } from '@/features/house/domain/houseErrors';
import type { HouseMember } from '@/features/house/domain/HouseMember';
import { moneyEntriesRepository } from '@/features/money/data/moneyEntriesRepository';
import { monthPlanRepository } from '@/features/money/data/monthPlanRepository';
import { settlementsRepository } from '@/features/money/data/settlementsRepository';
import {
  balanceFor,
  canStartSettling,
  countedEntriesOfMonth,
  isAllSquare,
  isMonthSettled,
} from '@/features/money/domain/balance';
import { owedAfterChange } from '@/features/money/domain/billChange';
import type { MoneyEntry } from '@/features/money/domain/moneyEntry';
import {
  spentOnPart,
  whoLooksAfter,
  withPart,
  type MonthPlan,
} from '@/features/money/domain/monthPlan';
import {
  settlementIdFor,
  settlementToStart,
  waitingSettlementOf,
  type Settlement,
} from '@/features/money/domain/settlement';
import { shopBillFor } from '@/features/money/domain/shopBill';
import { owedPaiseFor } from '@/features/money/domain/split';
import { notesRepository } from '@/features/notes/data/notesRepository';
import type { Note } from '@/features/notes/domain/note';
import { memoryAuthClient } from '@/library/auth/memoryAuthClient';
import { memoryDatabase } from '@/library/database/memoryDatabase';
import { monthKeyOf } from '@/library/time/formatTime';

type Subscribe<Data> = (
  onData: (data: Data) => void,
  onError: (error: Error) => void,
) => () => void;

interface Watched<Data> {
  now: () => Data;
}

const stopWatching: (() => void)[] = [];

function settle(): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, 5));
}

function watch<Data>(subscribe: Subscribe<Data>): Watched<Data> {
  let latest: Data | undefined;
  stopWatching.push(
    subscribe(
      data => {
        latest = data;
      },
      error => {
        throw error;
      },
    ),
  );
  return { now: () => latest as Data };
}

function phoneOf(userId: string, familyId: string) {
  const entries = watch<MoneyEntry[]>((onData, onError) =>
    moneyEntriesRepository.subscribeToEntries(familyId, onData, onError),
  );
  const settlements = watch<Settlement[]>((onData, onError) =>
    settlementsRepository.subscribeToSettlements(familyId, onData, onError),
  );

  return {
    house: watch<House | null>((onData, onError) =>
      houseRepository.subscribeToHouse(familyId, onData, onError),
    ),
    members: watch<HouseMember[]>((onData, onError) =>
      houseRepository.subscribeToMembers(familyId, onData, onError),
    ),
    list: watch<ListItem[]>((onData, onError) =>
      cartItemsRepository.subscribeToListItems(familyId, onData, onError),
    ),
    kitchen: watch<KitchenItem[]>((onData, onError) =>
      inventoryItemsRepository.subscribeToKitchenItems(familyId, onData, onError),
    ),
    trip: watch<ShoppingTrip | null>((onData, onError) =>
      shoppingTripsRepository.subscribeToActiveTrip(familyId, onData, onError),
    ),
    notes: watch<Note[]>((onData, onError) =>
      notesRepository.subscribeToNotes(familyId, onData, onError),
    ),
    plan: watch<MonthPlan>((onData, onError) =>
      monthPlanRepository.subscribeToPlan(familyId, onData, onError),
    ),
    settlements,
    balance: () => balanceFor(entries.now(), settlements.now(), userId),
    entries,
  };
}

function named(items: { name: string }[]): string[] {
  return items.map(item => item.name).sort();
}

const NEW_THING = { category: null, reason: null, isPicked: false, gettingById: null };

describe('two people, from signing up to deleting an account', () => {
  beforeAll(() => {
    memoryDatabase.clear();
    memoryAuthClient.signInAs(null);
  });

  afterAll(() => stopWatching.forEach(stop => stop()));

  it('runs the whole story on the memory database', async () => {
    const mara = await accountRepository.signUp({
      name: 'Mara',
      email: 'mara@example.com',
      password: 'long enough',
    });
    const dev = await accountRepository.signUp({
      name: 'Dev',
      email: 'dev@example.com',
      password: 'long enough',
    });
    await expect(
      accountRepository.signUp({
        name: 'Mara',
        email: 'Mara@example.com',
        password: 'another one',
      }),
    ).rejects.toMatchObject({ code: 'AUTH_EMAIL_IN_USE' });
    await expect(
      accountRepository.signIn({ email: 'mara@example.com', password: 'wrongpass' }),
    ).rejects.toMatchObject({ code: 'AUTH_INVALID_CREDENTIALS' });
    const maraPerson = { userId: mara.userId, name: mara.name };
    const devPerson = { userId: dev.userId, name: dev.name };

    const house = await houseRepository.createHouse({ name: 'Ours', person: maraPerson });
    const maraPhone = phoneOf(mara.userId, house.familyId);
    await settle();
    expect(maraPhone.house.now()).toMatchObject({ name: 'Ours', code: house.code });
    expect(maraPhone.members.now().map(member => member.name)).toEqual(['Mara']);

    const invitation = await houseRepository.findInvitation(house.code, dev.userId);
    expect(invitation).toMatchObject({ familyName: 'Ours', createdByName: 'Mara' });
    expect(reasonOf(await houseRepository.findInvitation('NOPE22', dev.userId).catch(e => e))).toBe(
      'codeNotFound',
    );

    await houseRepository.joinHouse({ code: house.code, person: devPerson });
    const devPhone = phoneOf(dev.userId, house.familyId);
    await settle();
    expect(named(maraPhone.members.now())).toEqual(['Dev', 'Mara']);
    expect(named(devPhone.members.now())).toEqual(['Dev', 'Mara']);
    expect(
      reasonOf(
        await houseRepository.joinHouse({ code: house.code, person: devPerson }).catch(e => e),
      ),
    ).toBe('alreadyInThisHouse');
    expect(
      reasonOf(
        await houseRepository
          .joinHouse({ code: house.code, person: { userId: 'sam', name: 'Sam' } })
          .catch(e => e),
      ),
    ).toBe('houseFull');

    await cartItemsRepository.addItems(house.familyId, mara.userId, [
      { ...NEW_THING, name: 'Milk' },
      { ...NEW_THING, name: 'Salt/Pepper' },
    ]);
    const milkId = devPhone.list.now().find(item => item.name === 'Milk')?.id ?? '';
    await cartItemsRepository.setDetails(milkId, { quantity: 2, memo: 'the blue one' });
    await cartItemsRepository.addItems(
      house.familyId,
      dev.userId,
      [{ ...NEW_THING, name: 'milk' }],
      named(devPhone.list.now()),
    );
    expect(named(devPhone.list.now())).toEqual(['Milk', 'Salt/Pepper']);
    expect(devPhone.list.now().find(item => item.id === milkId)).toMatchObject({
      quantity: 2,
      memo: 'the blue one',
    });
    expect(devPhone.list.now().find(item => item.name === 'Salt/Pepper')?.addedById).toBe(
      mara.userId,
    );

    const rice = { familyId: house.familyId, userId: dev.userId, name: 'Rice', category: null };
    await groceryWrites.setKitchenLevel({ ...rice, pressed: 'out', listItem: null });
    const riceOnList = maraPhone.list.now().find(item => item.name === 'Rice') ?? null;
    expect(riceOnList).toMatchObject({ reason: 'out', addedById: dev.userId });
    await groceryWrites.setKitchenLevel({ ...rice, pressed: null, listItem: riceOnList });
    expect(named(maraPhone.list.now())).toEqual(['Milk', 'Salt/Pepper']);

    await shoppingTripsRepository.startTrip(house.familyId, dev.userId);
    expect(maraPhone.trip.now()?.shopperId).toBe(dev.userId);
    await cartItemsRepository.setPicked(milkId, true);
    expect(maraPhone.list.now().find(item => item.id === milkId)?.isPicked).toBe(true);
    const plan = planShopFinish(devPhone.list.now());
    await groceryWrites.finishShop({
      familyId: house.familyId,
      userId: dev.userId,
      boughtItems: plan.boughtItems,
      tripId: devPhone.trip.now()?.id ?? null,
    });
    await moneyEntriesRepository.saveEntry(
      shopBillFor({
        entryId: 'shop-bill',
        familyId: house.familyId,
        paidById: dev.userId,
        amountPaise: 64000,
        thingsBought: plan.boughtItems.length,
        isShared: true,
      }),
    );
    expect(named(maraPhone.list.now())).toEqual(['Salt/Pepper']);
    expect(maraPhone.kitchen.now().find(item => item.name === 'Milk')?.level).toBe('plenty');
    expect(maraPhone.trip.now()).toBeNull();

    await notesRepository.postNote({
      familyId: house.familyId,
      authorId: mara.userId,
      text: 'We are out of coffee',
    });
    const [note] = devPhone.notes.now();
    expect(note).toMatchObject({ authorId: mara.userId, text: 'We are out of coffee' });
    await groceryWrites.claimItem({
      familyId: house.familyId,
      userId: dev.userId,
      name: 'Coffee',
      category: null,
      gettingById: dev.userId,
    });
    expect(maraPhone.list.now().find(item => item.name === 'Coffee')?.gettingById).toBe(dev.userId);
    await notesRepository.editNote(note.id, 'Coffee is coming');
    expect(devPhone.notes.now()[0].text).toBe('Coffee is coming');
    await notesRepository.postNote({
      familyId: house.familyId,
      authorId: dev.userId,
      text: 'I will get coffee',
    });
    expect(maraPhone.notes.now().map(posted => posted.authorId)).toContain(dev.userId);
    await notesRepository.deleteNote(note.id);
    expect(devPhone.notes.now().map(posted => posted.text)).toEqual(['I will get coffee']);

    await moneyEntriesRepository.saveEntry({
      entryId: 'internet',
      familyId: house.familyId,
      title: 'Internet',
      amountPaise: 100000,
      paidById: mara.userId,
      owedPaise: owedPaiseFor(100000, 'another', 30000),
      part: 'Bills',
      activityText: 'logged internet',
      activityDetail: '',
    });
    expect(maraPhone.balance()).toEqual({ direction: 'youOwe', amountPaise: 2000 });
    expect(devPhone.balance()).toEqual({ direction: 'theyOwe', amountPaise: 2000 });
    await moneyEntriesRepository.setEntryQuestion('shop-bill', 'Was it this much?');
    expect(devPhone.entries.now().find(entry => entry.id === 'shop-bill')?.question).toBe(
      'Was it this much?',
    );

    const lastMonth = new Date();
    lastMonth.setDate(0);
    memoryDatabase.seed('moneyEntries', [
      {
        id: 'last-month-gas',
        familyId: house.familyId,
        title: 'Gas',
        amountPaise: 10000,
        paidById: mara.userId,
        owedPaise: 5000,
        part: null,
        boughtAt: null,
        deliveryFeePaise: 0,
        spentAt: lastMonth,
        question: null,
        isUndone: false,
        createdAt: lastMonth,
      },
    ]);
    await settle();
    expect(countedEntriesOfMonth(maraPhone.entries.now(), monthKeyOf(lastMonth))).toHaveLength(1);
    expect(maraPhone.balance()).toEqual({ direction: 'theyOwe', amountPaise: 3000 });
    expect(devPhone.balance()).toEqual({ direction: 'youOwe', amountPaise: 3000 });
    expect(canStartSettling(maraPhone.balance(), maraPhone.settlements.now())).toBe(true);
    expect(canStartSettling(devPhone.balance(), devPhone.settlements.now())).toBe(true);

    const devSaysPaid = settlementToStart({
      settlementId: settlementIdFor(house.familyId, 'first'),
      familyId: house.familyId,
      balance: devPhone.balance(),
      userId: dev.userId,
      otherId: mara.userId,
    });
    expect(devSaysPaid).toMatchObject({ askedById: dev.userId, owesId: dev.userId });
    await settlementsRepository.start(devSaysPaid);
    await settle();
    expect(waitingSettlementOf(maraPhone.settlements.now())).toMatchObject({
      status: 'asked',
      askedById: dev.userId,
      owesId: dev.userId,
      amountPaise: 3000,
    });
    expect(canStartSettling(maraPhone.balance(), maraPhone.settlements.now())).toBe(false);
    await settlementsRepository.takeBack(devSaysPaid.settlementId);
    await settle();
    expect(maraPhone.settlements.now()).toEqual([]);
    await settlementsRepository.start(devSaysPaid);
    await settlementsRepository.agree(devSaysPaid.settlementId);
    await settle();
    expect(devPhone.settlements.now()[0].status).toBe('agreed');
    expect(maraPhone.balance().direction).toBe('even');
    expect(devPhone.balance().direction).toBe('even');
    expect(isAllSquare(maraPhone.entries.now(), maraPhone.settlements.now(), mara.userId)).toBe(
      true,
    );
    expect(
      isMonthSettled(maraPhone.entries.now(), maraPhone.settlements.now(), monthKeyOf(lastMonth)),
    ).toBe(true);

    await moneyEntriesRepository.saveEntry({
      entryId: 'plumber',
      familyId: house.familyId,
      title: 'Plumber',
      amountPaise: 80000,
      paidById: mara.userId,
      owedPaise: owedPaiseFor(80000, 'half'),
      part: null,
      activityText: 'logged plumber',
      activityDetail: '',
    });
    await settle();
    expect(devPhone.balance()).toEqual({ direction: 'youOwe', amountPaise: 40000 });
    const maraAsks = settlementToStart({
      settlementId: settlementIdFor(house.familyId, 'second'),
      familyId: house.familyId,
      balance: maraPhone.balance(),
      userId: mara.userId,
      otherId: dev.userId,
    });
    expect(maraAsks).toMatchObject({ askedById: mara.userId, owesId: dev.userId });
    await settlementsRepository.start(maraAsks);
    await settlementsRepository.agree(maraAsks.settlementId);
    await settle();
    expect(devPhone.settlements.now().map(settlement => settlement.status)).toEqual([
      'agreed',
      'agreed',
    ]);
    expect(maraPhone.balance().direction).toBe('even');
    expect(devPhone.balance().direction).toBe('even');

    await monthPlanRepository.setBudget(house.familyId, 4000000);
    expect(maraPhone.house.now()?.monthlyBudgetPaise).toBe(4000000);
    const parts = withPart(devPhone.plan.now().parts, {
      id: 'bills',
      name: 'Bills',
      amountPaise: 300000,
      lookedAfterBy: dev.userId,
    });
    await monthPlanRepository.setParts(house.familyId, parts);
    const maraPlan = maraPhone.plan.now();
    expect(maraPlan.budgetPaise).toBe(4000000);
    expect(whoLooksAfter(maraPlan.parts[3], mara.userId, dev)).toBe('Dev looks after it');
    expect(spentOnPart(maraPhone.entries.now(), 'Bills')).toBe(100000);
    expect(spentOnPart(maraPhone.entries.now(), 'Groceries')).toBeGreaterThan(0);

    const internet = maraPhone.entries.now().find(entry => entry.id === 'internet') as MoneyEntry;
    await moneyEntriesRepository.replaceEntry(
      'internet',
      {
        entryId: 'internet-changed',
        familyId: house.familyId,
        title: 'Internet',
        amountPaise: 120000,
        paidById: mara.userId,
        owedPaise: owedAfterChange(internet, 120000),
        part: internet.part,
        activityText: 'changed internet',
        activityDetail: '',
      },
      internet.spentAt,
    );
    await settle();
    expect(devPhone.entries.now().find(entry => entry.id === 'internet')?.isUndone).toBe(true);
    expect(spentOnPart(devPhone.entries.now(), 'Bills')).toBe(120000);
    expect(devPhone.balance().direction).toBe('even');

    const milk = maraPhone.kitchen.now().find(item => item.name === 'Milk') as KitchenItem;
    await inventoryItemsRepository.stopTracking([milk.id]);
    expect(named(devPhone.kitchen.now())).not.toContain('Milk');

    const houseBeforeDevLeaves = devPhone.house.now() as House;
    await houseRepository.leaveHouse(houseBeforeDevLeaves, dev.userId);
    expect(maraPhone.house.now()?.memberIds).toEqual([mara.userId]);
    expect(named(maraPhone.members.now())).toEqual(['Mara']);
    expect(named(maraPhone.list.now())).toEqual(['Coffee', 'Salt/Pepper']);
    expect(maraPhone.entries.now()).toHaveLength(5);

    const newCode = await houseRepository.makeNewCode(maraPhone.house.now() as House);
    expect(
      reasonOf(await houseRepository.findInvitation(house.code, dev.userId).catch(e => e)),
    ).toBe('codeNotFound');
    memoryAuthClient.signInAs({ id: mara.userId, email: 'mara@example.com', name: 'Mara' });
    await houseRepository.deleteMyAccount(maraPhone.house.now() as House, mara.userId);
    expect(maraPhone.house.now()).toBeNull();
    expect(memoryAuthClient.currentUser()).toBeNull();
    expect(await memoryDatabase.getDocument('familyCodes', newCode)).toBeNull();
    expect(await memoryDatabase.getDocument('familyMembers', mara.userId)).toBeNull();
  });
});
