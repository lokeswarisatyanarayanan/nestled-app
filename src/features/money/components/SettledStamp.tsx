import React from 'react';
import { StyleSheet, View } from 'react-native';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { colors } from '@/library/design/theme/colors';
import { spacing } from '@/library/design/theme/spacing';

const STAMP_BORDER_WIDTH = 3;
const STAMP_RADIUS = 6;

interface SettledStampProps {
  text?: string;
}

export function SettledStamp({ text = 'Settled' }: SettledStampProps) {
  return (
    <View style={styles.stamp} accessible accessibilityRole="text" accessibilityLabel={text}>
      <NestledText variant="stamp" color={colors.meaning.needsYou}>
        {text}
      </NestledText>
    </View>
  );
}

const styles = StyleSheet.create({
  stamp: {
    borderWidth: STAMP_BORDER_WIDTH,
    borderColor: colors.meaning.needsYou,
    borderRadius: STAMP_RADIUS,
    paddingTop: spacing.xsmall - 1,
    paddingBottom: spacing.xsmall + 1,
    paddingHorizontal: spacing.medium,
    transform: [{ rotate: '-11deg' }],
  },
});
