import React from 'react';
import { StyleSheet, View } from 'react-native';

import { LevelButton, LEVEL_BUTTON_WIDTH } from './LevelButton';
import { LEVEL_APPEARANCE, LEVELS, type Level } from './levels';
import { colors, layout, spacing } from '../../theme';
import { NestledText } from '../Core/NestledText';

export interface LevelPickerProps {
  itemName: string;
  value: Level;
  onChange: (level: Level) => void;
}

export function LevelPicker({ itemName, value, onChange }: LevelPickerProps) {
  return (
    <View
      style={styles.picker}
      accessibilityRole="radiogroup"
      accessibilityLabel={`How much ${itemName} is left`}
    >
      {LEVELS.map(level => (
        <LevelButton
          key={level}
          level={level}
          selected={value === level}
          itemName={itemName}
          onSelect={onChange}
        />
      ))}
    </View>
  );
}

export function LevelPickerHeader() {
  return (
    <View
      style={styles.header}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {LEVELS.map(level => (
        <NestledText
          key={level}
          variant="footnote"
          align="center"
          color={colors.text.muted}
          style={styles.headerLabel}
        >
          {LEVEL_APPEARANCE[level].label}
        </NestledText>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  picker: {
    flexDirection: 'row',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingBottom: spacing.xsmall + 1,
    borderBottomWidth: layout.border.medium,
    borderBottomColor: colors.text.primary,
  },
  headerLabel: {
    width: LEVEL_BUTTON_WIDTH,
  },
});
