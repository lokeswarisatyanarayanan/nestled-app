import React, { useCallback } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import Animated from 'react-native-reanimated';

import { haptics } from '@/library/haptics/haptics';

import { TickRingIcon } from '../../icons/TickRingIcon';
import { usePop } from '../../motion/usePop';
import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';
import { spacing } from '../../theme/spacing';
import type { TextVariantName } from '../../theme/typography';
import { NestledText } from '../foundation/NestledText';

export type TickRowSize = keyof typeof layout.row;

export interface TickRowProps {
  title: string;
  subtitle?: string;
  subtitleTone?: 'muted' | 'needsYou';
  checked: boolean;
  onToggle?: () => void;
  size?: TickRowSize;
  strikeWhenChecked?: boolean;
  accessibilityHint?: string;
}

const TITLE_VARIANTS: Record<TickRowSize, TextVariantName> = {
  regular: 'rowTitleRegular',
  home: 'rowTitleRegular',
  kitchen: 'rowTitleRegular',
  large: 'rowTitleLarge',
  done: 'rowTitleDone',
};

export function TickRow({
  title,
  subtitle,
  subtitleTone = 'muted',
  checked,
  onToggle,
  size = 'regular',
  strikeWhenChecked = false,
  accessibilityHint,
}: TickRowProps) {
  const surface = useSurface();
  const popStyle = usePop(checked);

  const handlePress = useCallback(() => {
    haptics.medium();
    onToggle?.();
  }, [onToggle]);

  return (
    <Pressable
      onPress={handlePress}
      disabled={!onToggle}
      style={[styles.row, { minHeight: layout.row[size] }]}
      accessibilityRole="checkbox"
      accessibilityLabel={subtitle ? `${title}, ${subtitle}` : title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ checked, disabled: !onToggle }}
    >
      <Animated.View style={popStyle}>
        <TickRingIcon checked={checked} ringColor={surface.text} tickColor={surface.onText} />
      </Animated.View>
      <View style={styles.text}>
        <NestledText variant={TITLE_VARIANTS[size]} strike={strikeWhenChecked && checked}>
          {title}
        </NestledText>
        {subtitle ? (
          <NestledText
            variant="caption"
            color={subtitleTone === 'needsYou' ? surface.needsYou : surface.muted}
          >
            {subtitle}
          </NestledText>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.medium,
    paddingVertical: spacing.small,
    marginHorizontal: -layout.section.cardSides,
    paddingHorizontal: layout.section.cardSides,
  },
  text: {
    flex: 1,
    minWidth: 0,
  },
});
