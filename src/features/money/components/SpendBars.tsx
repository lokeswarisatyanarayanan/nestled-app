import React from 'react';
import { StyleSheet, View } from 'react-native';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { colors } from '@/library/design/theme/colors';
import { layout } from '@/library/design/theme/constants';
import { radius } from '@/library/design/theme/radius';
import { spacing } from '@/library/design/theme/spacing';

import type { SpendBar } from '../domain/monthSpend';

const BARS_HEIGHT = 48;
const EMPTY_BAR_HEIGHT = 3;
const BAR_GAP = 3;

interface SpendBarsProps {
  total: string;
  text: string;
  bars: SpendBar[];
  accessibilityLabel: string;
}

function barColor(bar: SpendBar): string {
  if (bar.heightFraction === null) return colors.bar.empty;
  return bar.isOverPace ? colors.meaning.needsYou : colors.meaning.fine;
}

export function SpendBars({ total, text, bars, accessibilityLabel }: SpendBarsProps) {
  return (
    <View style={styles.box}>
      <NestledText variant="boxNumber">{total}</NestledText>
      <NestledText variant="caption" style={styles.text}>
        {text}
      </NestledText>
      <View
        style={styles.bars}
        accessible
        accessibilityRole="image"
        accessibilityLabel={accessibilityLabel}
      >
        {bars.map(bar => (
          <View
            key={bar.day}
            style={[
              styles.bar,
              {
                height:
                  bar.heightFraction === null
                    ? EMPTY_BAR_HEIGHT
                    : Math.round(bar.heightFraction * BARS_HEIGHT),
                backgroundColor: barColor(bar),
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    marginTop: spacing.medium + spacing.xxsmall,
    borderWidth: layout.border.medium,
    borderColor: colors.meaning.fine,
    borderRadius: radius.medium,
    paddingVertical: spacing.medium + spacing.xxsmall,
    paddingHorizontal: spacing.large,
  },
  text: {
    marginTop: spacing.xsmall - 1,
  },
  bars: {
    marginTop: spacing.medium + spacing.xxsmall,
    height: BARS_HEIGHT,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: BAR_GAP,
    borderBottomWidth: layout.border.medium,
    borderBottomColor: colors.meaning.fine,
  },
  bar: {
    flex: 1,
  },
});
