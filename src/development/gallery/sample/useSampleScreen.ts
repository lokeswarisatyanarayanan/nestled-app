import { useEffect } from 'react';

import { useLocalSearchParams } from 'expo-router';

import { hideMessage, showMessage } from '@/library/design/components/feedback/messageStore';
import type { TabBarItem } from '@/library/design/components/navigation/TabBar';
import type { SurfaceName } from '@/library/design/theme/colors';

const ITEM_NAMES = [
  'Milk',
  'Curd',
  'Coffee beans',
  'Rice',
  'Toor dal',
  'Onions',
  'Tomatoes',
  'Green chillies',
  'Coriander',
  'Eggs',
  'Bread',
  'Butter',
  'Cooking oil',
  'Dish soap',
  'Washing powder',
  'Birthday candles',
  'பால் கோவா',
  'Bananas',
  'Tea',
  'Sugar',
  'Salt',
  'Kitchen roll',
];

const REPEAT_MILLISECONDS = 5000;
const LARGEST_TEXT_SCALE = 2;
const doNothing = () => undefined;

const TAB_ITEMS: TabBarItem[] = [
  { key: 'home', label: 'Home', icon: 'home', selected: false, onPress: doNothing },
  { key: 'list', label: 'List', icon: 'list', selected: true, onPress: doNothing },
  { key: 'notes', label: 'Notes', icon: 'notes', selected: false, onPress: doNothing },
  { key: 'money', label: 'Money', icon: 'money', selected: false, onPress: doNothing },
];

type SampleParams = Partial<Record<'surface' | 'textSize' | 'tabs' | 'message' | 'button', string>>;

export function useSampleScreen() {
  const requested = useLocalSearchParams<SampleParams>();
  const messageKind = requested.message ?? 'undo';

  useEffect(() => {
    if (messageKind === 'none') return undefined;
    const show = () =>
      messageKind === 'failed'
        ? showMessage({ text: 'That did not save. Try again.', tone: 'failed' })
        : showMessage({ text: 'Curd is on the list', onUndo: doNothing });
    show();
    const repeat = setInterval(show, REPEAT_MILLISECONDS);
    return () => {
      clearInterval(repeat);
      hideMessage();
    };
  }, [messageKind]);

  const surface: SurfaceName = requested.surface === 'ink' ? 'ink' : 'paper';

  return {
    surface,
    textScale: requested.textSize === 'largest' ? LARGEST_TEXT_SCALE : 1,
    showsTabs: requested.tabs === 'yes' && surface === 'paper',
    showsMainButton: requested.button !== 'no',
    tabItems: TAB_ITEMS,
    itemNames: ITEM_NAMES,
  };
}
