import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { useAisleScreen } from './useAisleScreen';
import { ItemPickerFields } from '../../components/itemPicker/ItemPickerFields';

export function AisleScreen() {
  const aisle = useAisleScreen();

  return (
    <Screen
      surface="ink"
      header={
        <ScreenHeader
          title="Found something?"
          subtitle="It goes on this trip, already picked up."
          back={{ label: 'Cancel', onPress: aisle.goBack }}
        />
      }
      footer={
        <NestledButton
          label={aisle.addLabel}
          variant={aisle.hasPicked ? 'solid' : 'outlined'}
          onPress={aisle.addPickedUp}
        />
      }
    >
      <ItemPickerFields picker={aisle.picker} alreadyThereText="is already on this trip." />
    </Screen>
  );
}
