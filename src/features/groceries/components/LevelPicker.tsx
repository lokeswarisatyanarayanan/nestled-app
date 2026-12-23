import React from 'react';
import { StyleSheet, View } from 'react-native';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { useSurface } from '@/library/design/surface/useSurface';
import { layout } from '@/library/design/theme/constants';
import { spacing } from '@/library/design/theme/spacing';

import { LEVEL_APPEARANCE, LEVELS, type Level } from './levelAppearance';
import { LevelButton, LEVEL_BUTTON_WIDTH } from './LevelButton';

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
  const surface = useSurface();

  return (
    <View
      style={[styles.header, { borderBottomColor: surface.text }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {LEVELS.map(level => (
        <NestledText
          key={level}
          variant="footnote"
          align="center"
          color={surface.muted}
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
    paddingTop: spacing.medium + spacing.xxsmall,
    paddingBottom: spacing.xsmall + 1,
    borderBottomWidth: layout.border.medium,
  },
  headerLabel: {
    width: LEVEL_BUTTON_WIDTH,
  },
});
