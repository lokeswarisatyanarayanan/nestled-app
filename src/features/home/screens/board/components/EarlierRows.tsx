import React from 'react';
import { StyleSheet } from 'react-native';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { SectionHeading } from '@/library/design/components/foundation/SectionHeading';
import { ListRow } from '@/library/design/components/rows/ListRow';
import { useSurface } from '@/library/design/surface/useSurface';
import { spacing } from '@/library/design/theme/spacing';

import type { EarlierRow } from '../useEarlierRows';

interface EarlierRowsProps {
  rows: EarlierRow[];
}

export function EarlierRows({ rows }: EarlierRowsProps) {
  const surface = useSurface();

  return (
    <>
      <SectionHeading text="Earlier" />
      {rows.length === 0 ? (
        <NestledText variant="note" color={surface.muted} style={styles.paragraph}>
          Nothing yet. Shops and bills show up here.
        </NestledText>
      ) : (
        rows.map(row => (
          <ListRow
            key={row.key}
            title={row.title}
            subtitle={row.subtitle}
            face={row.face}
            size="compact"
            struck={row.isUndone}
            action={{
              label: row.actionLabel,
              accessibilityLabel: row.actionAccessibilityLabel,
              onPress: row.onAction,
            }}
          />
        ))
      )}
    </>
  );
}

const styles = StyleSheet.create({
  paragraph: {
    marginTop: spacing.medium + spacing.xxsmall,
  },
});
