import React from 'react';
import { StyleSheet } from 'react-native';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { spacing } from '@/library/design/theme/spacing';

interface ParagraphProps {
  text: string;
}

export function Paragraph({ text }: ParagraphProps) {
  return (
    <NestledText variant="note" style={styles.paragraph}>
      {text}
    </NestledText>
  );
}

const styles = StyleSheet.create({
  paragraph: {
    marginTop: spacing.medium + spacing.xxsmall,
  },
});
