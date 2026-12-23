import React from 'react';
import { StyleSheet, View } from 'react-native';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Stack } from '@/library/design/components/foundation/Stack';
import { colors } from '@/library/design/theme/colors';
import { layout } from '@/library/design/theme/constants';
import { radius } from '@/library/design/theme/radius';

const BAR_HEIGHT = 14;

interface SpentBarProps {
  text: string;
  fraction: number;
  isOverBudget: boolean;
  onChangeBudget?: () => void;
}

export function SpentBar({ text, fraction, isOverBudget, onChangeBudget }: SpentBarProps) {
  return (
    <Stack>
      <View style={styles.line}>
        <NestledText variant="heading" style={styles.text}>
          {text}
        </NestledText>
        {onChangeBudget ? (
          <NestledButton
            label="Change"
            variant="link"
            size="small"
            accessibilityLabel="Change the monthly budget"
            onPress={onChangeBudget}
          />
        ) : null}
      </View>
      <View
        style={styles.bar}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={text}
        accessibilityValue={{ min: 0, max: 100, now: Math.round(fraction * 100) }}
      >
        <View
          style={[
            styles.fill,
            {
              width: `${Math.round(fraction * 100)}%`,
              backgroundColor: isOverBudget ? colors.meaning.needsYou : colors.meaning.fine,
            },
          ]}
        />
      </View>
    </Stack>
  );
}

const styles = StyleSheet.create({
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    columnGap: layout.gap.nextToEachOther,
  },
  text: {
    flexShrink: 1,
  },
  bar: {
    height: BAR_HEIGHT,
    borderWidth: layout.border.medium,
    borderColor: colors.meaning.fine,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
});
