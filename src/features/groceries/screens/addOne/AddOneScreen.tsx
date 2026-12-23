import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { useAddOneScreen } from './useAddOneScreen';
import { ItemPickerFields } from '../../components/itemPicker/ItemPickerFields';

export function AddOneScreen() {
  const addOne = useAddOneScreen();

  return (
    <Screen
      header={
        <ScreenHeader
          title="Add to the list"
          subtitle="For this trip only. The sweep stays as it is."
          back={{ label: 'Cancel', onPress: addOne.goBack }}
        />
      }
      footer={
        <NestledButton
          label={addOne.addLabel}
          variant={addOne.hasPicked ? 'solid' : 'outlined'}
          onPress={addOne.addPicked}
        />
      }
    >
      <ItemPickerFields picker={addOne.picker} alreadyThereText="is already on the list." />
    </Screen>
  );
}
