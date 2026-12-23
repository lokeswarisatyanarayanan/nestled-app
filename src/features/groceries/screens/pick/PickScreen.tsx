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
          step="Step 2 of 3"
          back={{ label: 'Back', onPress: pick.goBack }}
        />
      }
      footer={<NestledButton label={pick.continueLabel} onPress={pick.continueToLevels} />}
    >
      <ItemPickerFields picker={pick.picker} alreadyThereText="is already picked." />
    </Screen>
  );
}
