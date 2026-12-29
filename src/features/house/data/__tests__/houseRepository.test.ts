import { createMemoryAuthClient } from '@/library/auth/memoryAuthClient';
import { createMemoryDatabase } from '@/library/database/memoryDatabase';

import type { HousePerson } from '../../domain/housePerson';
import { createHouseRepository } from '../createHouseRepository';

const MARA: HousePerson = { userId: 'mara', name: 'Mara' };
const DEV: HousePerson = { userId: 'dev', name: 'Dev' };
const STRANGER: HousePerson = { userId: 'stranger', name: 'Sam' };

interface StoredFamily {
  name: string;
  code: string;
  memberIds: string[];
  createdById: string;
}

interface StoredMember {
  familyId: string;
  initials: string;
}

function codesInOrder(...codes: string[]): () => string {
  let next = 0;
  return () => codes[Math.min(next++, codes.length - 1)];
}

function setUp(...codes: string[]) {
  const store = createMemoryDatabase();
  const repository = createHouseRepository(store, createMemoryAuthClient(), codesInOrder(...codes));
  return { store, repository };
}

async function reasonFrom(action: Promise<unknown>): Promise<string> {
  try {
    await action;
    return 'nothing was refused';
  } catch (error) {
    return (error as { reason?: string }).reason ?? String(error);
  }
}

describe('houseRepository', () => {
  it('creates the house, its code and the first member together', async () => {
    const { store, repository } = setUp('TAPE47');

    const house = await repository.createHouse({ name: '  ', person: MARA });

    expect(house).toMatchObject({ name: 'Ours', code: 'TAPE47', memberIds: ['mara'] });
    expect(await store.getDocument('families', house.familyId)).toMatchObject({
      createdById: 'mara',
      monthlyBudgetPaise: 0,
    });
    expect(await store.getDocument('familyCodes', 'TAPE47')).toMatchObject({
      familyId: house.familyId,
      familyName: 'Ours',
      createdByName: 'Mara',
    });
    expect(await store.getDocument<StoredMember>('familyMembers', 'mara')).toMatchObject({
      familyId: house.familyId,
      initials: 'M',
    });
  });

  it('tries another code when the first one is taken', async () => {
    const { repository } = setUp('TAPE47', 'TAPE47', 'REEK29');

    await repository.createHouse({ name: 'Ours', person: MARA });
    const second = await repository.createHouse({ name: 'Theirs', person: STRANGER });

    expect(second.code).toBe('REEK29');
  });

  it('gives up when every code it makes is taken', async () => {
    const { repository } = setUp('TAPE47');

    await repository.createHouse({ name: 'Ours', person: MARA });

    expect(await reasonFrom(repository.createHouse({ name: 'Theirs', person: STRANGER }))).toBe(
      'noFreeCode',
    );
  });

  it('lets the second person join with the code', async () => {
    const { store, repository } = setUp('TAPE47');
    const house = await repository.createHouse({ name: 'Ours', person: MARA });

    const invitation = await repository.findInvitation('TAPE47', DEV.userId);
    const joined = await repository.joinHouse({ code: 'TAPE47', person: DEV });

    expect(invitation).toMatchObject({ familyName: 'Ours', createdByName: 'Mara' });
    expect(joined.memberIds).toEqual(['mara', 'dev']);
    expect(await store.getDocument<StoredFamily>('families', house.familyId)).toMatchObject({
      memberIds: ['mara', 'dev'],
    });
    expect(await store.getDocument<StoredMember>('familyMembers', 'dev')).toMatchObject({
      familyId: house.familyId,
      initials: 'D',
    });
  });

  it('says so when no house uses the code', async () => {
    const { repository } = setUp('TAPE47');

    expect(await reasonFrom(repository.findInvitation('TAPE49', DEV.userId))).toBe('codeNotFound');
    expect(await reasonFrom(repository.joinHouse({ code: 'TAPE49', person: DEV }))).toBe(
      'codeNotFound',
    );
  });

  it('refuses a third person', async () => {
    const { store, repository } = setUp('TAPE47');
    const house = await repository.createHouse({ name: 'Ours', person: MARA });
    await repository.joinHouse({ code: 'TAPE47', person: DEV });

    expect(await reasonFrom(repository.findInvitation('TAPE47', STRANGER.userId))).toBe(
      'houseFull',
    );
    expect(await reasonFrom(repository.joinHouse({ code: 'TAPE47', person: STRANGER }))).toBe(
      'houseFull',
    );
    expect(await store.getDocument('familyMembers', 'stranger')).toBeNull();
    expect((await store.getDocument<StoredFamily>('families', house.familyId))?.memberIds).toEqual([
      'mara',
      'dev',
    ]);
  });

  it('says the house is full when the rules will not let a stranger read it', async () => {
    const { store, repository } = setUp('TAPE47');
    await repository.createHouse({ name: 'Ours', person: MARA });
    await repository.joinHouse({ code: 'TAPE47', person: DEV });
    store.setAccessRule(access => access.collection !== 'families');

    expect(await reasonFrom(repository.findInvitation('TAPE47', STRANGER.userId))).toBe(
      'houseFull',
    );
    expect(await reasonFrom(repository.joinHouse({ code: 'TAPE47', person: STRANGER }))).toBe(
      'houseFull',
    );
  });

  it('says the house is full when someone else joined a moment before', async () => {
    const { store, repository } = setUp('TAPE47');
    await repository.createHouse({ name: 'Ours', person: MARA });
    store.setAccessRule(access => access.kind === 'read');

    expect(await reasonFrom(repository.joinHouse({ code: 'TAPE47', person: STRANGER }))).toBe(
      'houseFull',
    );
    store.setAccessRule(null);
    expect(await store.getDocument('familyMembers', 'stranger')).toBeNull();
  });

  it('writes only the four fields the rules allow on a member', async () => {
    const { store, repository } = setUp('TAPE47');
    await repository.createHouse({ name: 'Ours', person: MARA });
    await repository.joinHouse({ code: 'TAPE47', person: DEV });

    const { id, ...fields } = (await store.getDocument('familyMembers', 'dev')) ?? { id: '' };
    expect(id).toBe('dev');
    expect(Object.keys(fields).sort()).toEqual(['color', 'familyId', 'initials', 'name']);
  });

  it('stops the old code working when a new one is made', async () => {
    const { store, repository } = setUp('TAPE47', 'REEK29');
    const house = await repository.createHouse({ name: 'Ours', person: MARA });

    const newCode = await repository.makeNewCode(house);

    expect(newCode).toBe('REEK29');
    expect(await store.getDocument('familyCodes', 'TAPE47')).toBeNull();
    expect(await reasonFrom(repository.joinHouse({ code: 'TAPE47', person: DEV }))).toBe(
      'codeNotFound',
    );
    expect((await repository.joinHouse({ code: 'REEK29', person: DEV })).memberIds).toEqual([
      'mara',
      'dev',
    ]);
    expect((await store.getDocument<StoredFamily>('families', house.familyId))?.code).toBe(
      'REEK29',
    );
  });

  it('lets someone alone in their own house join another, and removes the empty one', async () => {
    const { store, repository } = setUp('TAPE47', 'REEK29');
    const maraHouse = await repository.createHouse({ name: 'Ours', person: MARA });
    const devHouse = await repository.createHouse({ name: 'Mistake', person: DEV });

    await repository.joinHouse({ code: 'TAPE47', person: DEV });

    expect(await store.getDocument('families', devHouse.familyId)).toBeNull();
    expect(await store.getDocument('familyCodes', 'REEK29')).toBeNull();
    expect(await store.getDocument<StoredMember>('familyMembers', 'dev')).toMatchObject({
      familyId: maraHouse.familyId,
    });
  });

  it('does not let someone join the house they are already in', async () => {
    const { repository } = setUp('TAPE47');
    await repository.createHouse({ name: 'Ours', person: MARA });

    expect(await reasonFrom(repository.joinHouse({ code: 'TAPE47', person: MARA }))).toBe(
      'alreadyInThisHouse',
    );
  });

  it('lets someone back into their own house with its code, and mends a lost member', async () => {
    const { store, repository } = setUp('TAPE47');
    const house = await repository.createHouse({ name: 'Ours', person: MARA });
    await store.runBatch(batch => batch.delete('familyMembers', 'mara'));

    const sameHouse = await repository.comeBackIn({ code: 'TAPE47', person: MARA });

    expect(sameHouse.familyId).toBe(house.familyId);
    expect(await store.getDocument<StoredMember>('familyMembers', 'mara')).toMatchObject({
      familyId: house.familyId,
    });
  });

  it('does not let a stranger come back into a house they were never in', async () => {
    const { repository } = setUp('TAPE47');
    await repository.createHouse({ name: 'Ours', person: MARA });

    expect(await reasonFrom(repository.comeBackIn({ code: 'TAPE47', person: STRANGER }))).toBe(
      'codeNotFound',
    );
  });

  it('renames the house and what the code shows', async () => {
    const { store, repository } = setUp('TAPE47');
    const house = await repository.createHouse({ name: 'Ours', person: MARA });

    await repository.renameHouse(house, 'The flat');

    expect((await store.getDocument<StoredFamily>('families', house.familyId))?.name).toBe(
      'The flat',
    );
    expect(await store.getDocument('familyCodes', 'TAPE47')).toMatchObject({
      familyName: 'The flat',
      createdByName: 'Mara',
    });
  });

  it('keeps the house for the person who stays when the other leaves', async () => {
    const { store, repository } = setUp('TAPE47');
    await repository.createHouse({ name: 'Ours', person: MARA });
    const house = await repository.joinHouse({ code: 'TAPE47', person: DEV });

    await repository.leaveHouse(house, 'mara');

    expect(await store.getDocument('familyMembers', 'mara')).toBeNull();
    expect(await store.getDocument<StoredFamily>('families', house.familyId)).toMatchObject({
      memberIds: ['dev'],
      createdById: 'dev',
    });
    expect(await store.getDocument('familyCodes', 'TAPE47')).not.toBeNull();
  });

  it('removes the house and its code when the last person leaves', async () => {
    const { store, repository } = setUp('TAPE47');
    const house = await repository.createHouse({ name: 'Ours', person: MARA });

    await repository.leaveHouse(house, 'mara');

    expect(await store.getDocument('families', house.familyId)).toBeNull();
    expect(await store.getDocument('familyCodes', 'TAPE47')).toBeNull();
  });
});

describe('your account', () => {
  async function signedUp(...codes: string[]) {
    const store = createMemoryDatabase();
    const auth = createMemoryAuthClient();
    const repository = createHouseRepository(store, auth, codesInOrder(...codes));
    const user = await auth.signUp({
      name: 'Mara',
      email: 'mara@example.com',
      password: 'coffeebeans',
    });
    const me: HousePerson = { userId: user.id, name: user.name };
    return { store, auth, repository, me };
  }

  it('changes your name on the account and on the house', async () => {
    const { store, auth, repository, me } = await signedUp('TAPE47');
    await repository.createHouse({ name: 'Ours', person: me });

    await repository.changeMyName(me.userId, ' Devika ', true);

    expect(auth.currentUser()?.name).toBe('Devika');
    expect(await store.getDocument('familyMembers', me.userId)).toMatchObject({
      name: 'Devika',
      initials: 'D',
    });
    expect(repository.signedInEmail()).toBe('mara@example.com');
  });

  it('deletes the account of the last person, and the house and code go too', async () => {
    const { store, auth, repository, me } = await signedUp('TAPE47');
    const house = await repository.createHouse({ name: 'Ours', person: me });

    await repository.deleteMyAccount(house, me.userId);

    expect(auth.currentUser()).toBeNull();
    expect(await store.getDocument('familyMembers', me.userId)).toBeNull();
    expect(await store.getDocument('families', house.familyId)).toBeNull();
    expect(await store.getDocument('familyCodes', 'TAPE47')).toBeNull();
  });

  it('deletes one account and leaves the house to the person who stays', async () => {
    const { store, auth, repository, me } = await signedUp('TAPE47');
    await repository.createHouse({ name: 'Ours', person: me });
    const house = await repository.joinHouse({ code: 'TAPE47', person: DEV });

    await repository.deleteMyAccount(house, me.userId);

    expect(auth.currentUser()).toBeNull();
    expect(await store.getDocument<StoredFamily>('families', house.familyId)).toMatchObject({
      memberIds: ['dev'],
      createdById: 'dev',
    });
  });
});
