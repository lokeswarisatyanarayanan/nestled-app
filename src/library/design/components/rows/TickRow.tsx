import React, { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { haptics } from '@/library/haptics/haptics';
import { sounds } from '@/library/sound/sounds';

import { ChevronIcon } from '../../icons/ChevronIcon';
import { TickRingIcon } from '../../icons/TickRingIcon';
import { usePressFeedback } from '../../motion/usePressFeedback';
import { useTickHold } from '../../motion/useTickHold';
import { useSurface } from '../../surface/useSurface';
import { animation, layout } from '../../theme/constants';
import { spacing } from '../../theme/spacing';
import type { TextVariantName } from '../../theme/typography';
import { NestledText } from '../foundation/NestledText';

export type TickRowSize = keyof typeof layout.row;

export interface TickRowProps {
  title: string;
  subtitle?: string;
  subtitleTone?: 'muted' | 'needsYou';
  value?: string;
  checked: boolean;
  onToggle?: () => void;
  onOpen?: () => void;
  size?: TickRowSize;
  tickSize?: number;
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

const STRIKE_THICKNESS = 1.5;

function StrikeLine({ shown, color }: { shown: boolean; color: string }) {
  const reducedMotion = useReducedMotion();
  const drawn = useSharedValue(0);

  useEffect(() => {
    drawn.value = withTiming(shown ? 1 : 0, {
      duration: reducedMotion || !shown ? 0 : animation.duration.strike,
    });
  }, [drawn, reducedMotion, shown]);

  const lineStyle = useAnimatedStyle(() => ({ width: `${drawn.value * 100}%` }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.strike, { backgroundColor: color }, lineStyle]}
    />
  );
}

export function TickRow({
  title,
  subtitle,
  subtitleTone = 'muted',
  value,
  checked,
  onToggle,
  onOpen,
  size = 'regular',
  tickSize = layout.tick.list,
  strikeWhenChecked = false,
  accessibilityHint,
}: TickRowProps) {
  const surface = useSurface();
  const hold = useTickHold(checked, onToggle);
  const row = usePressFeedback('none');
  const arrow = usePressFeedback('arrow');
  const spokenLabel = [title, subtitle, value].filter(Boolean).join(', ');
  const isStruck = strikeWhenChecked && checked && !hold.isWaiting;

  const tick = () => {
    haptics.medium();
    if (!hold.shownChecked) sounds.tick();
    hold.press();
  };

  const words = (
    <View style={styles.words}>
      <View style={styles.text}>
        <View style={styles.title}>
          <NestledText variant={TITLE_VARIANTS[size]} strike={isStruck}>
            {title}
          </NestledText>
          <StrikeLine shown={hold.isWaiting && hold.shownChecked} color={surface.text} />
        </View>
        {subtitle ? (
          <NestledText
            variant="caption"
            color={subtitleTone === 'needsYou' ? surface.needsYou : surface.muted}
          >
            {subtitle}
          </NestledText>
        ) : null}
      </View>
      {value ? <NestledText variant="rowValue">{value}</NestledText> : null}
      {onOpen ? (
        <Animated.View style={arrow.moveStyle}>
          <ChevronIcon direction="more" color={surface.text} />
        </Animated.View>
      ) : null}
    </View>
  );

  if (!onOpen) {
    return (
      <Pressable
        onPress={tick}
        disabled={!onToggle}
        style={[styles.row, { minHeight: layout.row[size] }]}
        accessibilityRole="checkbox"
        accessibilityLabel={spokenLabel}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ checked, disabled: !onToggle }}
      >
        <TickRingIcon
          checked={hold.shownChecked}
          ringColor={surface.text}
          tickColor={surface.onText}
          size={tickSize}
        />
        {words}
      </Pressable>
    );
  }

  return (
    <View style={[styles.row, { minHeight: layout.row[size] }]}>
      <Animated.View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, { backgroundColor: surface.pressed }, row.shadeStyle]}
      />
      <Pressable
        onPress={tick}
        disabled={!onToggle}
        style={styles.tickTarget}
        hitSlop={layout.hitSlop.small}
        accessibilityRole="checkbox"
        accessibilityLabel={`Got ${title}`}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ checked, disabled: !onToggle }}
      >
        <TickRingIcon
          checked={hold.shownChecked}
          ringColor={surface.text}
          tickColor={surface.onText}
          size={tickSize}
        />
      </Pressable>
      <Pressable
        style={[styles.open, { minHeight: layout.row[size] }]}
        onPress={() => {
          haptics.light();
          onOpen();
        }}
        onPressIn={() => {
          row.onPressIn();
          arrow.onPressIn();
        }}
        onPressOut={() => {
          row.onPressOut();
          arrow.onPressOut();
        }}
        accessibilityRole="button"
        accessibilityLabel={spokenLabel}
        accessibilityHint="Opens it"
      >
        {words}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.small,
    marginHorizontal: -layout.section.cardSides,
    paddingHorizontal: layout.section.cardSides,
  },
  tickTarget: {
    width: layout.tick.tapArea,
    height: layout.tick.tapArea,
    marginLeft: -spacing.small,
    alignItems: 'center',
    justifyContent: 'center',
  },
  open: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
    paddingVertical: spacing.small,
  },
  words: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.medium,
  },
  text: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    alignSelf: 'flex-start',
    maxWidth: '100%',
    justifyContent: 'center',
  },
  strike: {
    position: 'absolute',
    left: 0,
    height: STRIKE_THICKNESS,
  },
});
