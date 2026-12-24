import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Page } from '@/library/design/components/foundation/Page';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { usePickScreen } from './usePickScreen';
import { ItemPickerFields } from '../../components/itemPicker/ItemPickerFields';

export function PickScreen() {
  const pick = usePickScreen();

  return (
    <Page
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
    </Page>
  );
}
