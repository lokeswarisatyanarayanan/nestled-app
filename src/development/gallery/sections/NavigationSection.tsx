import React, { useState } from 'react';

import { RoundButton } from '@/library/design/components/actions/RoundButton';
import { Face } from '@/library/design/components/foundation/Face';
import { Stack } from '@/library/design/components/foundation/Stack';
import { HeaderButton } from '@/library/design/components/navigation/HeaderButton';
import { HeaderPill } from '@/library/design/components/navigation/HeaderPill';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { TabBar } from '@/library/design/components/navigation/TabBar';
import type { TabIconName } from '@/library/design/icons/TabIcon';

const TABS: { key: TabIconName; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'list', label: 'List' },
  { key: 'notes', label: 'Notes' },
  { key: 'money', label: 'Money' },
];

const doNothing = () => undefined;

export function NavigationSection() {
  const [selectedTab, setSelectedTab] = useState<TabIconName>('list');

  return (
    <>
      <ScreenHeader
        screenName="Home"
        leading={
          <HeaderPill
            label="Ours"
            onPress={doNothing}
            accessibilityLabel="Your house and settings"
            leading={
              <>
                <Face initial="M" tone="blush" size="header" />
                <Face initial="D" tone="ink" size="header" />
              </>
            }
          />
        }
        accessory={<HeaderButton label="Write a note" onPress={doNothing} />}
      />
      <ScreenHeader
        title="to get"
        count="5"
        titleSize="tab"
        accessory={<HeaderPill label="Kitchen" onPress={doNothing} />}
      />
      <ScreenHeader
        title="August"
        titleSize="tab"
        accessory={
          <Stack sideBySide>
            <RoundButton icon="back" accessibilityLabel="Month before" onPress={doNothing} />
            <RoundButton
              icon="forward"
              accessibilityLabel="Month after"
              onPress={doNothing}
              disabled
            />
          </Stack>
        }
      />
      <ScreenHeader title="Log a bill" back={{ label: 'Cancel', onPress: doNothing }} />
      <ScreenHeader
        title="What do you two usually buy?"
        step="Step 2 of 2"
        subtitle="We ticked a few to start."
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
