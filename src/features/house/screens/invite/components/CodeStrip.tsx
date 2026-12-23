import React from 'react';
import { StyleSheet, View } from 'react-native';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { colors } from '@/library/design/theme/colors';
import { spacing } from '@/library/design/theme/spacing';

const STRIP_BORDER_WIDTH = 2;
const STRIP_LETTER_SPACING = 6;

interface CodeStripProps {
  code: string;
}

export function CodeStrip({ code }: CodeStripProps) {
  return (
    <View
      style={styles.strip}
      accessible
      accessibilityRole="text"
      accessibilityLabel={`House code ${code.split('').join(' ')}`}
    >
      <NestledText
        variant="codeStrip"
        align="center"
        color={colors.label.text}
        letterSpacing={STRIP_LETTER_SPACING}
        adjustsFontSizeToFit
        numberOfLines={1}
      >
        {code}
      </NestledText>
    </View>
  );
}

const styles = StyleSheet.create({
  strip: {
    marginTop: spacing.large + spacing.small - 2,
    paddingTop: spacing.xsmall,
    paddingBottom: spacing.small + spacing.xxsmall,
    backgroundColor: colors.label.background,
    borderTopWidth: STRIP_BORDER_WIDTH,
    borderBottomWidth: STRIP_BORDER_WIDTH,
    borderColor: colors.label.border,
  },
});
