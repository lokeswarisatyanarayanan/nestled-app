import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ErrorBadgeIcon } from '../../icons/ErrorBadgeIcon';
import { useSurface } from '../../surface/useSurface';
import { spacing } from '../../theme/spacing';
import { NestledText } from '../foundation/NestledText';

interface ErrorNoteProps {
  text: string;
}

export function ErrorNote({ text }: ErrorNoteProps) {
  const surface = useSurface();

  return (
    <View style={styles.row} accessibilityRole="alert" accessibilityLiveRegion="polite">
      <View style={styles.badge} accessibilityElementsHidden>
        <ErrorBadgeIcon />
      </View>
      <NestledText variant="noteStrong" color={surface.needsYou} style={styles.text}>
        {text}
      </NestledText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.small,
    marginTop: spacing.small + spacing.xxsmall,
  },
  badge: {
    marginTop: 1,
  },
  text: {
    flex: 1,
  },
});
