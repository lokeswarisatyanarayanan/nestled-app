import { liveQueryOptions } from '@/library/query/liveQueryOptions';

import { activityRepository } from '../data/activityRepository';
import type { Activity } from '../domain/activity';

export const homeKeys = {
  activity: (familyId: string) => ['home', familyId, 'activity'] as const,
};

export function activityQueryOptions(familyId: string) {
  return liveQueryOptions<Activity[]>({
    queryKey: homeKeys.activity(familyId),
    subscribe: (onData, onError) =>
      activityRepository.subscribeToActivity(familyId, onData, onError),
  });
}
