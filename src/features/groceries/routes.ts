import type { Href } from 'expo-router';

export const groceryRoutes = {
  list: '/(tabs)/list' as Href,
  home: '/(tabs)/home' as Href,
  shop: '/shop' as Href,
  kitchen: '/(tabs)/list/kitchen' as Href,
  finish: '/finish' as Href,
  item: (name: string) => `/item?name=${encodeURIComponent(name)}` as Href,
};
