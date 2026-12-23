import { createDocumentId } from '@/library/database/createDocumentId';
import type { Database, OnData, OnError, StopListening } from '@/library/database/databaseTypes';

import { SHOPPING_TRIPS_COLLECTION, type StoredShoppingTrip } from './groceryCollections';
import type { ShoppingTrip } from '../domain/ShoppingTrip';

export function createShoppingTripsRepository(database: Database) {
  return {
    subscribeToActiveTrip(
      familyId: string,
      onData: OnData<ShoppingTrip | null>,
      onError: OnError,
    ): StopListening {
      return database.subscribeToQuery<StoredShoppingTrip>(
        SHOPPING_TRIPS_COLLECTION,
        [
          { field: 'familyId', equals: familyId },
          { field: 'isActive', equals: true },
        ],
        documents => {
          const [trip] = [...documents].sort(
            (first, second) =>
              (first.startedAt?.getTime() ?? 0) - (second.startedAt?.getTime() ?? 0),
          );
          onData(
            trip
              ? { id: trip.id, shopperId: trip.shopperId, startedAt: trip.startedAt ?? null }
              : null,
          );
        },
        onError,
      );
    },

    startTrip(familyId: string, shopperId: string): Promise<void> {
      return database.setDocument(SHOPPING_TRIPS_COLLECTION, createDocumentId(), {
        familyId,
        shopperId,
        isActive: true,
        startedAt: database.serverTime,
        finishedAt: null,
      });
    },
  };
}
