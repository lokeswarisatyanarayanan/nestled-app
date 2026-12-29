import { createDocumentId } from '@/library/database/createDocumentId';
import { database } from '@/library/database/database';
import type { BatchWriter } from '@/library/database/databaseTypes';

export const ACTIVITY_COLLECTION = 'activity';

export type ActivityKind = 'note' | 'handled' | 'money';

export interface NewActivity {
  familyId: string;
  kind: ActivityKind;
  actorId: string;
  text: string;
  detail: string;
}

export function addActivityToBatch(batch: BatchWriter, activity: NewActivity): void {
  batch.set(ACTIVITY_COLLECTION, createDocumentId(), {
    ...activity,
    createdAt: database.serverTime,
  });
}
