import type { AuthClient } from '@/library/auth/authTypes';
import { createDocumentId } from '@/library/database/createDocumentId';
import type { BatchWriter, Database, StoredDocument } from '@/library/database/databaseTypes';
import { isPermissionDenied } from '@/library/error/errorCodes';

import {
  FAMILIES_COLLECTION,
  FAMILY_CODES_COLLECTION,
  FAMILY_MEMBERS_COLLECTION,
} from './houseCollections';
import { isAloneIn, isFullHouse, type House } from '../domain/House';
import { createHouseCode } from '../domain/houseCode';
import { HouseError } from '../domain/houseErrors';
import type { HouseInvitation } from '../domain/HouseInvitation';
import { houseMemberFor, type HouseMember } from '../domain/HouseMember';
import { houseNameOrDefault, initialsOf, type HousePerson } from '../domain/housePerson';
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
    monthlyBudgetPaise: document.monthlyBudgetPaise ?? 0,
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

  async function readHouseIfAllowed(familyId: string): Promise<House | 'notAllowed' | null> {
    try {
      const house = await store.getDocument<StoredHouse>(FAMILIES_COLLECTION, familyId);
      return house ? toHouse(house) : null;
    } catch (error) {
      if (isPermissionDenied(error)) return 'notAllowed';
      throw error;
    }
  }

  async function houseOf(userId: string): Promise<House | null> {
    const member = await store.getDocument<StoredHouseMember>(FAMILY_MEMBERS_COLLECTION, userId);
    if (!member) return null;
    const house = await readHouseIfAllowed(member.familyId);
    return house === 'notAllowed' ? null : house;
  }

  function setMemberInBatch(batch: BatchWriter, person: HousePerson, house: House): void {
    const { userId, ...member } = houseMemberFor(person, house);
    batch.set(FAMILY_MEMBERS_COLLECTION, userId, member);
  }

  async function readInvitation(code: string): Promise<StoredDocument<StoredHouseCode>> {
    const invitation = await store.getDocument<StoredHouseCode>(FAMILY_CODES_COLLECTION, code);
    if (!invitation) throw new HouseError('codeNotFound');
    return invitation;
  }

  async function readJoinableHouse(familyId: string, userId: string): Promise<House> {
    const house = await readHouseIfAllowed(familyId);
    if (house === 'notAllowed') throw new HouseError('houseFull');
    if (!house) throw new HouseError('codeNotFound');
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
        { savedOnly: true },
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
      const house = toHouse({
        id: familyId,
        name: houseName,
        code,
        memberIds: [person.userId],
        monthlyBudgetPaise: 0,
        createdById: person.userId,
      });
      await store.runBatch(batch => {
        batch.set(FAMILIES_COLLECTION, familyId, {
          name: house.name,
          code: house.code,
          memberIds: house.memberIds,
          monthlyBudgetPaise: house.monthlyBudgetPaise,
          createdById: house.createdById,
          createdAt: store.serverTime,
        });
        batch.set(FAMILY_CODES_COLLECTION, code, {
          familyId,
          familyName: houseName,
          createdByName: person.name,
          houseCreatedAt: store.serverTime,
        });
        setMemberInBatch(batch, person, house);
      });

      return house;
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

      try {
        await store.runBatch(batch => {
          if (currentHouse && isAloneIn(currentHouse, person.userId)) {
            batch.delete(FAMILIES_COLLECTION, currentHouse.familyId);
            batch.delete(FAMILY_CODES_COLLECTION, currentHouse.code);
          }
          batch.update(FAMILIES_COLLECTION, house.familyId, { memberIds });
          setMemberInBatch(batch, person, house);
        });
      } catch (error) {
        throw isPermissionDenied(error) ? new HouseError('houseFull') : error;
      }

      return { ...house, memberIds };
    },

    async comeBackIn({ code, person }) {
      const invitation = await readInvitation(code);
      const house = await readHouseIfAllowed(invitation.familyId);
      if (!house || house === 'notAllowed' || !house.memberIds.includes(person.userId)) {
        throw new HouseError('codeNotFound');
      }
      await store.runBatch(batch => setMemberInBatch(batch, person, house));

      return house;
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

    signedInEmail() {
      return auth.currentUser()?.email ?? '';
    },

    async changeMyName(userId, name, isInAHouse) {
      const tidyName = name.trim();
      await auth.changeName(tidyName);
      if (!isInAHouse) return;
      await store.updateDocument(FAMILY_MEMBERS_COLLECTION, userId, {
        name: tidyName,
        initials: initialsOf(tidyName),
      });
    },

    async sendPasswordLink() {
      const email = auth.currentUser()?.email;
      if (email) await auth.sendPasswordReset(email);
    },

    async deleteMyAccount(house, userId) {
      if (house) await this.leaveHouse(house, userId);
      await auth.deleteAccount();
    },
  };
}
