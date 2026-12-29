import type { Href } from 'expo-router';

export const HOME_ROUTES = {
  home: '/(tabs)/home' as Href,
  list: '/(tabs)/list' as Href,
  notes: '/(tabs)/notes' as Href,
  money: '/(tabs)/money' as Href,
  kitchen: '/(tabs)/list?view=kitchen' as Href,
  month: '/(tabs)/money/month' as Href,
  settle: '/settle' as Href,
  settings: '/(tabs)/home/settings' as Href,
  invite: '/invite' as Href,
  writeNote: '/write-note' as Href,
  moneyTab: '/(tabs)/money' as Href,
  typeBill: '/bill' as Href,
  checkBill: '/check-bill' as Href,
  receiptFail: '/receipt-fail' as Href,
  developmentPanel: '/development' as Href,
};
