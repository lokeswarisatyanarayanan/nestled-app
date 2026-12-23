import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Stack } from '@/library/design/components/foundation/Stack';
import { ChipPicker } from '@/library/design/components/inputs/ChipPicker';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { useSurface } from '@/library/design/surface/useSurface';

import type { ItemPicker } from './useItemPicker';
import { QuietNote } from '../QuietNote';

interface ItemPickerFieldsProps {
  picker: ItemPicker;
  alreadyThereText: string;
}

export function ItemPickerFields({ picker, alreadyThereText }: ItemPickerFieldsProps) {
  const surface = useSurface();

  return (
    <Stack gap="differentParts">
      <Stack gap="nextToEachOther">
        <Stack gap="together">
          <NestledTextInput
            label="Find or type an item"
            value={picker.query}
            onChangeText={picker.setQuery}
            placeholder="Milk, cat food, anything"
            autoCorrect={false}
            returnKeyType="done"
            onSubmitEditing={picker.addTypedName}
          />
          {picker.nameAlreadyThere ? (
            <QuietNote text={`${picker.nameAlreadyThere} ${alreadyThereText}`} />
          ) : null}
        </Stack>
        {picker.nameToAdd ? (
          <NestledButton
            label={`Add “${picker.nameToAdd}”`}
            variant={surface.name === 'ink' ? 'light' : 'outlined'}
            size="medium"
            onPress={picker.addTypedName}
          />
        ) : null}
      </Stack>
      <ChipPicker groups={picker.chipGroups} onToggle={picker.toggleName} />
    </Stack>
  );
}
