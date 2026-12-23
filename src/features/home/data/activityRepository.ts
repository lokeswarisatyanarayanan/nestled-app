import { ACTIVITY_COLLECTION } from '@/library/activity/activityWrites';
import { database } from '@/library/database/database';
import type { StopListening, StoredDocument } from '@/library/database/databaseTypes';

import { newestFirst, type Activity, type ActivityKind } from '../domain/activity';

interface StoredActivity {
  familyId: string;
  kind: ActivityKind;
  actorId: string;
  text: string;
  detail?: string;
  createdAt: Date | null;
}

function toActivity(document: StoredDocument<StoredActivity>): Activity {
  return {
    id: document.id,
    kind: document.kind,
    actorId: document.actorId,
    text: document.text,
    detail: document.detail ?? '',
    createdAt: document.createdAt ?? new Date(),
  };
}

export const activityRepository = {
  subscribeToActivity(
    familyId: string,
    onData: (activities: Activity[]) => void,
    onError: (error: Error) => void,
  ): StopListening {
    return database.subscribeToQuery<StoredActivity>(
      ACTIVITY_COLLECTION,
      [{ field: 'familyId', equals: familyId }],
      documents => onData(newestFirst(documents.map(toActivity))),
      onError,
    );
  },
};
