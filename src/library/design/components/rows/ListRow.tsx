import React from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import Animated from 'react-native-reanimated';

import { haptics } from '@/library/haptics/haptics';
import { sounds, type SoundName } from '@/library/sound/sounds';

import { ChevronIcon } from '../../icons/ChevronIcon';
import { PlusIcon } from '../../icons/PlusIcon';
import { useGlow } from '../../motion/useGlow';
import { usePressFeedback } from '../../motion/usePressFeedback';
import { useSurface } from '../../surface/useSurface';
import { colors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { spacing } from '../../theme/spacing';
import type { TextVariantName } from '../../theme/typography';
import { Touchable } from '../actions/Touchable';
import { Face, type FaceTone } from '../foundation/Face';
import { NestledText } from '../foundation/NestledText';
import { useTextScalePreview } from '../foundation/TextScalePreview';
import { SwitchKnob } from '../inputs/SwitchKnob';

export type ListRowSize = 'compact' | 'regular' | 'tall' | 'home';

export interface ListRowAction {
  label: string;
  accessibilityLabel: string;
  tone?: 'fine' | 'needsYou';
  onPress: () => void;
}

export interface ListRowProps {
  title: string;
  subtitle?: string;
  subtitleTone?: 'muted' | 'needsYou';
  value?: string;
  valueVariant?: TextVariantName;
  face?: { initial: string; tone: FaceTone };
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  switchedOn?: boolean;
  below?: React.ReactNode;
  size?: ListRowSize;
  struck?: boolean;
  showsPlus?: boolean;
  onPress?: () => void;
  action?: ListRowAction;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  sound?: SoundName;
  glowKey?: string | number | null;
}

const MINIMUM_HEIGHTS: Record<ListRowSize, number> = {
  compact: layout.row.done,
  regular: layout.row.regular,
  tall: layout.row.kitchen,
  home: layout.row.home,
};

const TITLE_VARIANTS: Record<ListRowSize, TextVariantName> = {
  compact: 'rowTitleDone',
  regular: 'rowTitleRegular',
  tall: 'rowTitleRegular',
  home: 'rowTitleRegular',
};

const STACKING_TEXT_SCALE = 1.5;
const PLUS_SIZE = 22;

export function ListRow({
  title,
  subtitle,
  subtitleTone = 'muted',
  value,
  valueVariant = 'rowValue',
  face,
  leading,
  trailing,
  switchedOn,
  below,
  size = 'regular',
  struck = false,
  showsPlus = false,
  onPress,
  action,
  accessibilityLabel,
  accessibilityHint,
  sound,
  glowKey,
}: ListRowProps) {
  const surface = useSurface();
  const { fontScale } = useWindowDimensions();
  const row = usePressFeedback('none');
  const arrow = usePressFeedback('arrow');
  const glowStyle = useGlow(glowKey);
  const stacksValue = fontScale * useTextScalePreview() >= STACKING_TEXT_SCALE;
  const minHeight = MINIMUM_HEIGHTS[size];
  const spokenLabel = [title, subtitle, value].filter(Boolean).join(', ');
  const isSwitch = switchedOn !== undefined;
  const opensSomething = Boolean(onPress) && !showsPlus && !trailing && !isSwitch;

  return (
    <View style={[styles.row, { minHeight }]}>
      <Animated.View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, styles.glow, glowStyle]}
      />
      {onPress ? (
        <Animated.View
          pointerEvents="none"
          style={[StyleSheet.absoluteFill, { backgroundColor: surface.pressed }, row.shadeStyle]}
        />
      ) : null}
      <Pressable
        style={[styles.main, { minHeight }]}
        onPress={() => {
          haptics.light();
          if (sound) sounds[sound]();
          onPress?.();
        }}
        onPressIn={() => {
          row.onPressIn();
          arrow.onPressIn();
        }}
        onPressOut={() => {
          row.onPressOut();
          arrow.onPressOut();
        }}
        disabled={!onPress}
        accessible
        accessibilityRole={isSwitch ? 'switch' : onPress ? 'button' : 'text'}
        accessibilityState={isSwitch ? { checked: switchedOn } : undefined}
        accessibilityLabel={accessibilityLabel ?? spokenLabel}
        accessibilityHint={accessibilityHint}
      >
        <View style={styles.line}>
          {face ? <Face initial={face.initial} tone={face.tone} /> : leading}
          <View style={styles.text}>
            <NestledText variant={TITLE_VARIANTS[size]} strike={struck}>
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
            {value && stacksValue ? (
              <NestledText variant={valueVariant}>{value}</NestledText>
            ) : null}
          </View>
          {value && !stacksValue ? <NestledText variant={valueVariant}>{value}</NestledText> : null}
          {trailing}
          {isSwitch ? <SwitchKnob on={switchedOn} /> : null}
          {opensSomething ? (
            <Animated.View testID="row-arrow" style={arrow.moveStyle}>
              <ChevronIcon direction="more" color={surface.text} />
            </Animated.View>
          ) : null}
          {showsPlus ? <PlusIcon color={surface.text} size={PLUS_SIZE} /> : null}
        </View>
        {below}
      </Pressable>
      {action ? (
        <Touchable
          style={styles.action}
          onPress={action.onPress}
          accessibilityRole="button"
          accessibilityLabel={action.accessibilityLabel}
        >
          <NestledText
            variant="headerWord"
            color={action.tone === 'needsYou' ? surface.needsYou : surface.text}
          >
            {action.label}
          </NestledText>
        </Touchable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: -layout.section.cardSides,
    paddingHorizontal: layout.section.cardSides,
  },
  glow: {
    backgroundColor: colors.meaning.fineSoft,
  },
  main: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
    paddingVertical: spacing.small,
    gap: spacing.small,
  },
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.medium,
  },
  text: {
    flex: 1,
    minWidth: 0,
  },
  action: {
    minHeight: layout.control.small,
    minWidth: layout.touchTarget.minimum,
    paddingLeft: spacing.medium + spacing.xxsmall,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
});
