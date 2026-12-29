import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { PlusIcon } from '../../icons/PlusIcon';
import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { textVariants, typography } from '../../theme/typography';
import { Touchable } from '../actions/Touchable';
import { NestledText } from '../foundation/NestledText';

const MAXIMUM_LENGTH = 40;
const PLUS_SIZE = 18;

export interface AddSearchFieldProps {
  label: string;
  value: string;
  placeholder: string;
  leaveWord: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  onLeave: () => void;
}

export function AddSearchField({
  label,
  value,
  placeholder,
  leaveWord,
  onChangeText,
  onSubmit,
  onLeave,
}: AddSearchFieldProps) {
  const surface = useSurface();

  return (
    <View style={styles.row}>
      <View style={[styles.field, { backgroundColor: surface.field, borderColor: surface.text }]}>
        <PlusIcon color={surface.muted} size={PLUS_SIZE} />
        <TextInput
          style={[styles.input, { color: surface.text }]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={surface.placeholder}
          maxLength={MAXIMUM_LENGTH}
          autoFocus
          autoCorrect={false}
          returnKeyType="done"
          submitBehavior="submit"
          onSubmitEditing={onSubmit}
          accessibilityLabel={label}
          maxFontSizeMultiplier={typography.maxFontSizeMultiplier.control}
        />
      </View>
      <Touchable
        style={styles.leave}
        onPress={onLeave}
        accessibilityRole="button"
        accessibilityLabel={leaveWord}
      >
        <NestledText variant="headerWord">{leaveWord}</NestledText>
      </Touchable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.medium + spacing.xxsmall,
  },
  field: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.medium,
    minHeight: layout.control.openAddField,
    borderWidth: layout.border.medium,
    borderRadius: radius.field,
    paddingHorizontal: spacing.medium + spacing.xxsmall,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.small,
    fontFamily: textVariants.field.fontFamily,
    fontSize: textVariants.field.fontSize,
  },
  leave: {
    minHeight: layout.touchTarget.minimum,
    minWidth: layout.touchTarget.minimum,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
});
