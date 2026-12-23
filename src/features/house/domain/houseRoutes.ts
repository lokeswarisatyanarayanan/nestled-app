import type { Href } from 'expo-router';

export const HOUSE_ROUTES = {
  start: '/' as Href,
  home: '/(tabs)/home' as Href,
  makeOrJoin: '/(getting-in)/house' as Href,
  invite: '/invite' as Href,
  inviteFromSettings: '/invite?from=settings' as Href,
  firstTime: '/first-time' as Href,
  pickStaples: '/pick' as Href,
  editStaples: '/sweep?editing=1' as Href,
  confirm: (code: string) => `/(getting-in)/confirm?code=${code}` as Href,
};
