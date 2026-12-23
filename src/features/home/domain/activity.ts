export type ActivityKind = 'note' | 'handled' | 'money';

export interface Activity {
  id: string;
  kind: ActivityKind;
  actorId: string;
  text: string;
  detail: string;
  createdAt: Date;
}

export const NOTIFICATIONS_SHOWN = 20;

export function newestFirst(activities: Activity[]): Activity[] {
  return [...activities].sort(
    (first, second) => second.createdAt.getTime() - first.createdAt.getTime(),
  );
}

export function fromOtherPerson(activities: Activity[], myUserId: string): Activity[] {
  return newestFirst(activities.filter(activity => activity.actorId !== myUserId));
}

export function countNews(activities: Activity[], myUserId: string, seenAt: number): number {
  return fromOtherPerson(activities, myUserId).filter(
    activity => activity.createdAt.getTime() > seenAt,
  ).length;
}
