import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { usePickScreen } from './usePickScreen';
import { ItemPickerFields } from '../../components/itemPicker/ItemPickerFields';

export function PickScreen() {
  const pick = usePickScreen();

  return (
    <Screen
      header={
        <ScreenHeader
          title="What do you two usually buy?"
          subtitle="We ticked a few to start."
          step="Step 3 of 3"
          back={{ label: 'Back', onPress: pick.goBack }}
        />
      }
      mainButton={<NestledButton label="Open the house" onPress={pick.openHouse} />}
    >
      <ItemPickerFields picker={pick.picker} alreadyThereText="is already picked." />
    </Screen>
  );
}
