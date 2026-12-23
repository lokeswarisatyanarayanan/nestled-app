import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import Animated from 'react-native-reanimated';

import { haptics } from '@/library/haptics/haptics';

import { usePressScale } from '../../motion/usePressScale';
import { useSurface } from '../../surface/useSurface';
import { colors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { NestledText } from '../foundation/NestledText';

export interface StatBoxProps {
  number: string;
  label: string;
  tone?: 'fine' | 'needsYou';
  onPress: () => void;
}

export function StatBox({ number, label, tone = 'fine', onPress }: StatBoxProps) {
  const { animatedStyle, onPressIn, onPressOut } = usePressScale();
  const surface = useSurface();
  const needsYou = tone === 'needsYou';
  const foreground = needsYou ? colors.meaning.onNeedsYou : surface.text;

  return (
    <Animated.View style={[styles.wrapper, animatedStyle]}>
      <Pressable
        style={[styles.box, { borderColor: surface.text }, needsYou && styles.needsYou]}
        onPress={() => {
          haptics.light();
          onPress();
        }}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        accessibilityRole="button"
        accessibilityLabel={`${number}, ${label}`}
      >
        <NestledText variant="statNumber" color={foreground}>
          {number}
        </NestledText>
        <NestledText variant="caption" color={foreground} style={styles.label}>
          {label}
        </NestledText>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  box: {
    flex: 1,
    borderWidth: layout.border.medium,
    borderRadius: radius.medium,
    paddingTop: spacing.medium,
    paddingBottom: spacing.medium - 1,
    paddingHorizontal: spacing.medium + spacing.xxsmall,
  },
  needsYou: {
    backgroundColor: colors.meaning.needsYou,
    borderColor: colors.meaning.needsYou,
  },
  label: {
    marginTop: spacing.xsmall,
  },
});
