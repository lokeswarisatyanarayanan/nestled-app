import { useQuery } from '@tanstack/react-query';
import { useRouter, type Href } from 'expo-router';

import { facesForHouse, houseMembersQueryOptions, houseQueryOptions } from '@/features/house';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { useBoardNote } from './useBoardNote';
import { useBoardNotices } from './useBoardNotices';
import { useEarlierRows } from './useEarlierRows';
import { useHouseStats } from '../../components/useHouseStats';
import { countNews } from '../../domain/activity';
import { activityQueryOptions } from '../../query/activityQueryOptions';
import { useNotificationsSeen } from '../../query/useNotificationsSeen';

const DEVELOPMENT_PANEL_ROUTE = '/development' as Href;
const NOTIFICATIONS_ROUTE = '/notifications' as Href;
const SETTINGS_ROUTE = '/settings' as Href;
const WRITE_NOTE_ROUTE = '/write-note' as Href;

export function useBoardScreen() {
  const router = useRouter();
  const { familyId, userId, houseName, other } = useCurrentSession();
  const houseQuery = useQuery(houseQueryOptions(familyId));
  const membersQuery = useQuery(houseMembersQueryOptions(familyId));
  const activityQuery = useQuery(activityQueryOptions(familyId));
  const { seenAt, hasLoaded } = useNotificationsSeen();
  const boardNote = useBoardNote();
  const houseStats = useHouseStats();
  const notices = useBoardNotices(houseStats.settlement);
  const earlierRows = useEarlierRows(houseStats.entries);
  const house = houseQuery.data ?? null;

  return {
    title: houseName,
    faces: house ? facesForHouse(house, membersQuery.data ?? []) : [],
    newsCount: hasLoaded ? countNews(activityQuery.data ?? [], userId, seenAt) : 0,
    isAlone: other === null,
    isLoading: boardNote.isLoading || houseStats.isLoading,
    hasFailed: boardNote.hasFailed || houseStats.hasFailed,
    tryAgain: () => {
      boardNote.tryAgain();
      houseStats.tryAgain();
    },
    notices,
    note: boardNote.note,
    noteAuthor: boardNote.author,
    noteActions: boardNote.actions,
    stats: houseStats.stats,
    earlierRows,
    openNotifications: () => router.push(NOTIFICATIONS_ROUTE),
    openSettings: () => router.push(SETTINGS_ROUTE),
    writeNote: () => router.push(WRITE_NOTE_ROUTE),
    openDevelopmentPanel: __DEV__ ? () => router.push(DEVELOPMENT_PANEL_ROUTE) : undefined,
  };
}
