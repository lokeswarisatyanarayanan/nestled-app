import React from 'react';

import type { BottomTabBarProps } from 'expo-router/js-tabs';

import { TabBar } from '@/library/design/components/navigation/TabBar';
import type { TabIconName } from '@/library/design/icons/TabIcon';

const TAB_LABELS: Record<TabIconName, string> = {
  home: 'Home',
  list: 'Shopping',
  notes: 'Notes',
  money: 'Money',
};

function isTabName(name: string): name is TabIconName {
  return name in TAB_LABELS;
}

export function RoutedTabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const items = state.routes.flatMap((route, index) => {
    if (!isTabName(route.name)) return [];
    const selected = state.index === index;

    return [
      {
        key: route.key,
        label: TAB_LABELS[route.name],
        icon: route.name,
        selected,
        onPress: () => {
          const event = emitter.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!selected && !event.defaultPrevented) {
            navigateToTab(route.key);
          }
        },
      },
    ];
  });

  return <TabBar items={items} />;
}
