import type { Href } from 'expo-router';

import type { AddTarget } from './domain/addPage';

export const groceryRoutes = {
  list: '/(tabs)/list' as Href,
  home: '/(tabs)/home' as Href,
  shop: '/shop' as Href,
  kitchen: '/(tabs)/list?view=kitchen' as Href,
  editKitchen: '/(tabs)/list/edit-kitchen' as Href,
  finish: '/finish' as Href,
  add: (target: AddTarget) => `/add?to=${target}` as Href,
  item: (name: string) => `/item?name=${encodeURIComponent(name)}` as Href,
};
