import React from 'react';
import { StyleSheet, View } from 'react-native';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ChipPicker } from '@/library/design/components/inputs/ChipPicker';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { useSurface } from '@/library/design/surface/useSurface';
import { spacing } from '@/library/design/theme/spacing';

import type { ItemPicker } from './useItemPicker';
import { QuietNote } from '../QuietNote';

interface ItemPickerFieldsProps {
  picker: ItemPicker;
  alreadyThereText: string;
}

export function ItemPickerFields({ picker, alreadyThereText }: ItemPickerFieldsProps) {
  const surface = useSurface();

  return (
    <View>
      <NestledTextInput
        label="Find or type an item"
        value={picker.query}
        onChangeText={picker.setQuery}
        placeholder="Coffee, candles, anything"
        autoCorrect={false}
        returnKeyType="done"
        onSubmitEditing={picker.addTypedName}
      />
      {picker.nameToAdd ? (
        <View style={styles.addButton}>
          <NestledButton
            label={`Add “${picker.nameToAdd}”`}
            variant={surface.name === 'ink' ? 'light' : 'outlined'}
            size="medium"
            onPress={picker.addTypedName}
          />
        </View>
      ) : null}
      {picker.nameAlreadyThere ? (
        <QuietNote text={`${picker.nameAlreadyThere} ${alreadyThereText}`} />
      ) : null}
      <ChipPicker groups={picker.chipGroups} onToggle={picker.toggleName} />
    </View>
  );
}

const styles = StyleSheet.create({
  addButton: {
    marginTop: spacing.medium + spacing.xxsmall,
  },
});
