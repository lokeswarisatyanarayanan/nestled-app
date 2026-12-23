import type { Href } from 'expo-router';

export const HOUSE_ROUTES = {
  start: '/' as Href,
  home: '/(tabs)/home' as Href,
  makeOrJoin: '/(getting-in)/house' as Href,
  invite: '/(getting-in)/invite' as Href,
  inviteFromSettings: '/(getting-in)/invite?from=settings' as Href,
  firstTime: '/(getting-in)/first-time' as Href,
  pickStaples: '/(getting-in)/pick' as Href,
  editStaples: '/sweep?editing=1' as Href,
  confirm: (code: string) => `/(getting-in)/confirm?code=${code}` as Href,
};
