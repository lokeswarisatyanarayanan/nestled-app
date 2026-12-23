import { database } from '@/library/database/database';

import { FAMILY_MEMBERS_COLLECTION } from './houseCollections';
import type { HouseRepository } from '../domain/HouseRepository';

interface StoredHouseMember {
  name: string;
  initials: string;
  color: string;
  familyId: string;
}

export const houseRepository: HouseRepository = {
  subscribeToMembership(userId, onData, onError) {
    return database.subscribeToDocument<StoredHouseMember>(
      FAMILY_MEMBERS_COLLECTION,
      userId,
      document =>
        onData(
          document
            ? {
                userId: document.id,
                familyId: document.familyId,
                name: document.name,
                initials: document.initials,
                color: document.color,
              }
            : null,
        ),
      onError,
    );
  },
};
