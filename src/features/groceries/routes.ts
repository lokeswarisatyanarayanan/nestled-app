import type { Href } from 'expo-router';

export const groceryRoutes = {
  list: '/(tabs)/list' as Href,
  home: '/(tabs)/home' as Href,
  add: '/add' as Href,
  sweep: '/sweep' as Href,
  sweepEditing: '/sweep?editing=1' as Href,
  sweepAdd: '/sweep-add' as Href,
  shop: '/shop' as Href,
  aisle: '/aisle' as Href,
  live: '/live' as Href,
  putAway: '/put-away' as Href,
  seed: '/(getting-in)/seed' as Href,
  itemHistory: (name: string) => `/item-history?name=${encodeURIComponent(name)}` as Href,
  total: (boughtCount: number) => `/total?bought=${boughtCount}` as Href,
};
