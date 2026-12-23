import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { haptics } from '@/library/haptics/haptics';

import { useSurface } from '../../surface/useSurface';
import { colors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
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
  size?: keyof typeof layout.levelButton;
}

export function LevelButtons({ itemName, value, onChange, size = 'regular' }: LevelButtonsProps) {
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
          <Pressable
            key={level}
            style={[
              styles.button,
              layout.levelButton[size],
              { backgroundColor: buttonColors.background, borderColor: buttonColors.border },
            ]}
            onPress={() => {
              haptics.select();
              onChange(isPressed ? null : level);
            }}
            accessibilityRole="button"
            accessibilityLabel={`${itemName}: ${label}`}
            accessibilityState={{ selected: isPressed }}
          >
            <NestledText
              variant={size === 'large' ? 'levelButtonLarge' : 'levelButton'}
              color={buttonColors.text}
            >
              {label}
            </NestledText>
          </Pressable>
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
    borderWidth: layout.border.thick,
    borderRadius: radius.medium + 1,
  },
});
