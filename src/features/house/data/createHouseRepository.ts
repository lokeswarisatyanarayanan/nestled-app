import type { AuthClient } from '@/library/auth/authTypes';
import { createDocumentId } from '@/library/database/createDocumentId';
import type { Database, StoredDocument } from '@/library/database/databaseTypes';

import {
  FAMILIES_COLLECTION,
  FAMILY_CODES_COLLECTION,
  FAMILY_MEMBERS_COLLECTION,
} from './houseCollections';
import { isAloneIn, isFullHouse, type House } from '../domain/House';
import { isBudgetChoice } from '../domain/houseBudget';
import { createHouseCode } from '../domain/houseCode';
import { HouseError } from '../domain/houseErrors';
import type { HouseInvitation } from '../domain/HouseInvitation';
import type { HouseMember } from '../domain/HouseMember';
import {
  CREATOR_COLOR,
  DEFAULT_MONTHLY_BUDGET_PAISE,
  houseNameOrDefault,
  initialsOf,
  JOINER_COLOR,
} from '../domain/housePerson';
import type { HouseRepository } from '../domain/HouseRepository';

interface StoredHouseMember {
  name: string;
  initials: string;
  color: string;
  familyId: string;
}

interface StoredHouse {
  name: string;
  code: string;
  memberIds: string[];
  monthlyBudgetPaise?: number;
  createdById: string;
}

interface StoredHouseCode {
  familyId: string;
  familyName: string;
  createdByName: string;
  houseCreatedAt?: Date | null;
}

const MAXIMUM_CODE_ATTEMPTS = 8;

function toHouseMember(document: StoredDocument<StoredHouseMember>): HouseMember {
  return {
    userId: document.id,
    familyId: document.familyId,
    name: document.name,
    initials: document.initials,
    color: document.color,
  };
}

function toHouse(document: StoredDocument<StoredHouse>): House {
  return {
    familyId: document.id,
    name: document.name,
    code: document.code,
    memberIds: document.memberIds,
    monthlyBudgetPaise: document.monthlyBudgetPaise ?? DEFAULT_MONTHLY_BUDGET_PAISE,
    createdById: document.createdById,
  };
}

export function createHouseRepository(
  store: Database,
  auth: AuthClient,
  createCode: () => string = createHouseCode,
): HouseRepository {
  async function findFreeCode(): Promise<string> {
    for (let attempt = 0; attempt < MAXIMUM_CODE_ATTEMPTS; attempt += 1) {
      const code = createCode();
      const existing = await store.getDocument<StoredHouseCode>(FAMILY_CODES_COLLECTION, code);
      if (!existing) return code;
    }
    throw new HouseError('noFreeCode');
  }

  async function houseOf(userId: string): Promise<House | null> {
    const member = await store.getDocument<StoredHouseMember>(FAMILY_MEMBERS_COLLECTION, userId);
    if (!member) return null;
    const house = await store.getDocument<StoredHouse>(FAMILIES_COLLECTION, member.familyId);
    return house ? toHouse(house) : null;
  }

  async function readInvitation(code: string): Promise<StoredDocument<StoredHouseCode>> {
    const invitation = await store.getDocument<StoredHouseCode>(FAMILY_CODES_COLLECTION, code);
    if (!invitation) throw new HouseError('codeNotFound');
    return invitation;
  }

  async function readJoinableHouse(familyId: string, userId: string): Promise<House> {
    const stored = await store.getDocument<StoredHouse>(FAMILIES_COLLECTION, familyId);
    if (!stored) throw new HouseError('codeNotFound');
    const house = toHouse(stored);
    if (house.memberIds.includes(userId)) throw new HouseError('alreadyInThisHouse');
    if (isFullHouse(house)) throw new HouseError('houseFull');
    return house;
  }

  return {
    subscribeToMembership(userId, onData, onError) {
      return store.subscribeToDocument<StoredHouseMember>(
        FAMILY_MEMBERS_COLLECTION,
        userId,
        document => onData(document ? toHouseMember(document) : null),
        onError,
      );
    },

    subscribeToHouse(familyId, onData, onError) {
      return store.subscribeToDocument<StoredHouse>(
        FAMILIES_COLLECTION,
        familyId,
        document => onData(document ? toHouse(document) : null),
        onError,
      );
    },

    subscribeToMembers(familyId, onData, onError) {
      return store.subscribeToQuery<StoredHouseMember>(
        FAMILY_MEMBERS_COLLECTION,
        [{ field: 'familyId', equals: familyId }],
        documents => onData(documents.map(toHouseMember)),
        onError,
      );
    },

    subscribeToSignedInPerson(onData, onError) {
      return auth.subscribeToUser(
        user => onData(user ? { userId: user.id, name: user.name } : null),
        onError,
      );
    },

    async createHouse({ name, person }) {
      const code = await findFreeCode();
      const familyId = createDocumentId();
      const houseName = houseNameOrDefault(name);
      const storedHouse: StoredHouse = {
        name: houseName,
        code,
        memberIds: [person.userId],
        monthlyBudgetPaise: DEFAULT_MONTHLY_BUDGET_PAISE,
        createdById: person.userId,
      };

      await store.runBatch(batch => {
        batch.set(FAMILIES_COLLECTION, familyId, {
          ...storedHouse,
          createdAt: store.serverTime,
        });
        batch.set(FAMILY_CODES_COLLECTION, code, {
          familyId,
          familyName: houseName,
          createdByName: person.name,
          houseCreatedAt: store.serverTime,
        });
        batch.set(FAMILY_MEMBERS_COLLECTION, person.userId, {
          name: person.name,
          initials: initialsOf(person.name),
          color: CREATOR_COLOR,
          familyId,
        });
      });

      return toHouse({ id: familyId, ...storedHouse });
    },

    async findInvitation(code, userId): Promise<HouseInvitation> {
      const invitation = await readInvitation(code);
      await readJoinableHouse(invitation.familyId, userId);

      return {
        code,
        familyId: invitation.familyId,
        familyName: invitation.familyName,
        createdByName: invitation.createdByName,
        houseCreatedAt: invitation.houseCreatedAt ?? null,
      };
    },

    async joinHouse({ code, person }) {
      const invitation = await readInvitation(code);
      const house = await readJoinableHouse(invitation.familyId, person.userId);
      const currentHouse = await houseOf(person.userId);
      const memberIds = [...house.memberIds, person.userId];

      await store.runBatch(batch => {
        if (currentHouse && isAloneIn(currentHouse, person.userId)) {
          batch.delete(FAMILIES_COLLECTION, currentHouse.familyId);
          batch.delete(FAMILY_CODES_COLLECTION, currentHouse.code);
        }
        batch.update(FAMILIES_COLLECTION, house.familyId, { memberIds });
        batch.set(FAMILY_MEMBERS_COLLECTION, person.userId, {
          name: person.name,
          initials: initialsOf(person.name),
          color: person.userId === house.createdById ? CREATOR_COLOR : JOINER_COLOR,
          familyId: house.familyId,
        });
      });

      return { ...house, memberIds };
    },

    async makeNewCode(house) {
      const oldInvitation = await store.getDocument<StoredHouseCode>(
        FAMILY_CODES_COLLECTION,
        house.code,
      );
      const code = await findFreeCode();

      await store.runBatch(batch => {
        batch.delete(FAMILY_CODES_COLLECTION, house.code);
        batch.set(FAMILY_CODES_COLLECTION, code, {
          familyId: house.familyId,
          familyName: house.name,
          createdByName: oldInvitation?.createdByName ?? '',
          houseCreatedAt: oldInvitation?.houseCreatedAt ?? null,
        });
        batch.update(FAMILIES_COLLECTION, house.familyId, { code });
      });

      return code;
    },

    async renameHouse(house, name) {
      const houseName = houseNameOrDefault(name);

      await store.runBatch(batch => {
        batch.update(FAMILIES_COLLECTION, house.familyId, { name: houseName });
        batch.set(FAMILY_CODES_COLLECTION, house.code, { familyName: houseName }, { merge: true });
      });
    },

    setMonthlyBudget(familyId, monthlyBudgetPaise) {
      if (!isBudgetChoice(monthlyBudgetPaise)) {
        return Promise.reject(new Error('That is not one of the monthly budgets'));
      }
      return store.updateDocument(FAMILIES_COLLECTION, familyId, { monthlyBudgetPaise });
    },

    async leaveHouse(house, userId) {
      const remainingMemberIds = house.memberIds.filter(memberId => memberId !== userId);

      await store.runBatch(batch => {
        batch.delete(FAMILY_MEMBERS_COLLECTION, userId);
        if (remainingMemberIds.length === 0) {
          batch.delete(FAMILIES_COLLECTION, house.familyId);
          batch.delete(FAMILY_CODES_COLLECTION, house.code);
          return;
        }
        batch.update(FAMILIES_COLLECTION, house.familyId, {
          memberIds: remainingMemberIds,
          createdById: remainingMemberIds.includes(house.createdById)
            ? house.createdById
            : remainingMemberIds[0],
        });
      });
    },

    signOut() {
      return auth.signOut();
    },
  };
}
