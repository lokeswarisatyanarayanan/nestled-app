import { useEffect, useState } from 'react';

import { useLocalSearchParams, useNavigation, useRouter } from 'expo-router';

import { groceryRoutes } from '../../routes';
import { clearJustAdded } from '../../state/justAddedStore';

export type ShoppingView = 'list' | 'kitchen';

export const SHOPPING_TABS: { key: ShoppingView; label: string }[] = [
  { key: 'list', label: 'To get' },
  { key: 'kitchen', label: 'Kitchen' },
];

export function useShoppingScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const params = useLocalSearchParams<{ view?: string }>();
  const view: ShoppingView = params.view === 'kitchen' ? 'kitchen' : 'list';
  const [visit, setVisit] = useState(0);

  const startNewVisit = () => {
    clearJustAdded();
    setVisit(current => current + 1);
  };

  useEffect(() => {
    const tabs = navigation.getParent();
    if (!tabs) return undefined;
    return tabs.addListener('blur' as never, startNewVisit);
  }, [navigation]);

  return {
    view,
    visit,
    tabs: SHOPPING_TABS,
    showView: (next: ShoppingView) => {
      startNewVisit();
      router.setParams({ view: next });
    },
    editKitchen: () => router.push(groceryRoutes.editKitchen),
  };
}
