import type { Href } from 'expo-router';

export const HOUSE_ROUTES = {
  start: '/' as Href,
  home: '/(tabs)/home' as Href,
  makeOrJoin: '/(getting-in)/house' as Href,
  joinAnotherHouse: '/(getting-in)/house?another=1' as Href,
  invite: '/invite' as Href,
  inviteFromSettings: '/invite?from=settings' as Href,
  firstTime: '/first-time' as Href,
  you: '/you' as Href,
  planTheMonth: '/plan-month?setup=1' as Href,
  pickStaples: '/pick' as Href,
  yourMonth: '/(tabs)/money/month' as Href,
  editStaples: '/(tabs)/list?view=kitchen' as Href,
  confirm: (code: string) => `/(getting-in)/confirm?code=${code}` as Href,
};

export const SETUP_STEP_COUNT = 3;

export function setupStepLabel(step: number): string {
  return `Step ${step} of ${SETUP_STEP_COUNT}`;
}
