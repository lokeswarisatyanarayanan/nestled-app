import React from 'react';
import { StyleSheet } from 'react-native';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { useSurface } from '@/library/design/surface/useSurface';
import { spacing } from '@/library/design/theme/spacing';

interface QuietNoteProps {
  text: string;
}

export function QuietNote({ text }: QuietNoteProps) {
  const surface = useSurface();

  return (
    <NestledText variant="note" color={surface.muted} style={styles.note}>
      {text}
    </NestledText>
  );
}

const styles = StyleSheet.create({
  note: {
    marginTop: spacing.medium + spacing.xxsmall,
  },
});
