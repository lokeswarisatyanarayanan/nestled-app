import { useEffect } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useRouter, type Href } from 'expo-router';

import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';

import { fromOtherPerson, NOTIFICATIONS_SHOWN, type ActivityKind } from '../../domain/activity';
import { activityQueryOptions } from '../../query/activityQueryOptions';
import { useNotificationsSeen } from '../../query/useNotificationsSeen';

const ROUTE_FOR_KIND: Record<ActivityKind, Href> = {
  note: '/(tabs)/home' as Href,
  handled: '/(tabs)/list' as Href,
  money: '/(tabs)/money' as Href,
};

export interface NotificationRow {
  key: string;
  title: string;
  subtitle: string;
  face: { initial: string; tone: 'needsYou' | 'fine' };
  onPress: () => void;
}

export function useNotificationsScreen() {
  const router = useRouter();
  const { familyId, userId } = useCurrentSession();
  const people = usePeople();
  const activityQuery = useQuery(activityQueryOptions(familyId));
  const { markAllSeen } = useNotificationsSeen();

  useEffect(() => {
    markAllSeen();
  }, []);

  const rows: NotificationRow[] = fromOtherPerson(activityQuery.data ?? [], userId)
    .slice(0, NOTIFICATIONS_SHOWN)
    .map(activity => {
      const person = people.personOf(activity.actorId);

      return {
        key: activity.id,
        title: `${people.nameOf(activity.actorId)} ${activity.text}`,
        subtitle: activity.detail,
        face: { initial: person?.initial ?? '?', tone: person?.faceTone ?? 'fine' },
        onPress: () => router.navigate(ROUTE_FOR_KIND[activity.kind]),
      };
    });

  return {
    rows,
    isLoading: activityQuery.isPending,
    hasFailed: activityQuery.isError,
    tryAgain: () => activityQuery.refetch(),
    goBack: () => router.back(),
  };
}
