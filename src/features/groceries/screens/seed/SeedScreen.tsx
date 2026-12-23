import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { useSeedScreen } from './useSeedScreen';
import { KitchenLevelRow } from '../../components/KitchenLevelRow';
import { LevelPickerHeader } from '../../components/LevelPicker';
import { QuietNote } from '../../components/QuietNote';

export function SeedScreen() {
  const seed = useSeedScreen();

  return (
    <Screen
      header={
        <ScreenHeader
          title="Anything already running low?"
          subtitle="Everything starts at plenty."
          step="Step 3 of 3"
          back={{ label: 'Back', onPress: seed.goBack }}
        />
      }
      footer={<NestledButton label="Open the house" onPress={seed.openHouse} />}
    >
      {seed.items.length === 0 ? (
        <QuietNote text="Nothing tracked yet. You can add things from the list later." />
      ) : (
        <LevelPickerHeader />
      )}
      {seed.items.map(item => (
        <KitchenLevelRow
          key={item.id}
          name={item.name}
          level={item.level}
          onChangeLevel={level => seed.setLevel(item.id, level)}
        />
      ))}
    </Screen>
  );
}
