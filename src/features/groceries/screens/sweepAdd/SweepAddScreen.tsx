import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { useSweepAddScreen } from './useSweepAddScreen';
import { ItemPickerFields } from '../../components/itemPicker/ItemPickerFields';

export function SweepAddScreen() {
  const sweepAdd = useSweepAddScreen();

  return (
    <Screen
      header={
        <ScreenHeader
          title="Track something else"
          subtitle="It shows up in every sweep, for both of you."
          back={{ label: 'Cancel', onPress: sweepAdd.goBack }}
        />
      }
      footer={
        <NestledButton
          label={sweepAdd.trackLabel}
          variant={sweepAdd.hasPicked ? 'solid' : 'outlined'}
          onPress={sweepAdd.trackPicked}
        />
      }
    >
      <ItemPickerFields picker={sweepAdd.picker} alreadyThereText="is already in the sweep." />
    </Screen>
  );
}
