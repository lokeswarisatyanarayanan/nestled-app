import React from 'react';
import { StyleSheet, View } from 'react-native';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { colors } from '@/library/design/theme/colors';
import { layout } from '@/library/design/theme/constants';
import { spacing } from '@/library/design/theme/spacing';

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
    paddingTop: spacing.xsmall,
    paddingBottom: spacing.small + spacing.xxsmall,
    backgroundColor: colors.label.background,
    borderTopWidth: layout.border.thick,
    borderBottomWidth: layout.border.thick,
    borderColor: colors.label.border,
  },
});
