import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useSurface } from '../../surface/useSurface';
import { colors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { Touchable } from '../actions/Touchable';
import { NestledText } from '../foundation/NestledText';

export type PressedLevel = 'low' | 'out';

const LEVELS: { level: PressedLevel; label: string }[] = [
  { level: 'low', label: 'Low' },
  { level: 'out', label: 'Out' },
];

export interface LevelButtonsProps {
  itemName: string;
  value: PressedLevel | null;
  onChange: (level: PressedLevel | null) => void;
}

export function LevelButtons({ itemName, value, onChange }: LevelButtonsProps) {
  const surface = useSurface();
  const pressedColors: Record<PressedLevel, { background: string; border: string; text: string }> =
    {
      low: {
        background: colors.meaning.needsYouSoft,
        border: colors.meaning.fine,
        text: colors.meaning.fine,
      },
      out: {
        background: colors.meaning.needsYou,
        border: colors.meaning.needsYou,
        text: colors.meaning.onNeedsYou,
      },
    };

  return (
    <View style={styles.row}>
      {LEVELS.map(({ level, label }) => {
        const isPressed = value === level;
        const buttonColors = isPressed
          ? pressedColors[level]
          : { background: colors.transparent, border: surface.fieldBorder, text: surface.text };

        return (
          <Touchable
            key={level}
            feel="chip"
            buzz="key"
            sound="key"
            style={[
              styles.button,
              { backgroundColor: buttonColors.background, borderColor: buttonColors.border },
            ]}
            onPress={() => onChange(isPressed ? null : level)}
            accessibilityRole="button"
            accessibilityLabel={`${itemName}: ${label}`}
            accessibilityState={{ selected: isPressed }}
          >
            <NestledText variant="levelButton" color={buttonColors.text}>
              {label}
            </NestledText>
          </Touchable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.small + spacing.xxsmall,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    width: layout.levelButton.width,
    height: layout.touchTarget.minimum,
    borderWidth: layout.border.thin,
    borderRadius: radius.pill,
  },
});
