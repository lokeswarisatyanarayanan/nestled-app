import React, { useState } from 'react';

import { Face } from '@/library/design/components/foundation/Face';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { TabBar } from '@/library/design/components/navigation/TabBar';
import type { TabIconName } from '@/library/design/icons/TabIcon';

const TABS: { key: TabIconName; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'list', label: 'List' },
  { key: 'money', label: 'Money' },
];

const doNothing = () => undefined;

export function NavigationSection() {
  const [selectedTab, setSelectedTab] = useState<TabIconName>('list');

  return (
    <>
      <ScreenHeader
        title="Ours"
        titleSize="large"
        subtitle="Tuesday"
        accessory={<Face initial="M" tone="needsYou" size="header" />}
      />
      <ScreenHeader
        title="Add one thing"
        back={{ label: 'Back', onPress: doNothing }}
        action={{ label: 'Done', onPress: doNothing }}
      />
      <ScreenHeader
        title="Make your house"
        titleSize="medium"
        step="2 of 3"
        back={{ label: 'Back', onPress: doNothing }}
      />
      <TabBar
        items={TABS.map(tab => ({
          key: tab.key,
          label: tab.label,
          icon: tab.key,
          selected: tab.key === selectedTab,
          onPress: () => setSelectedTab(tab.key),
        }))}
      />
    </>
  );
}
