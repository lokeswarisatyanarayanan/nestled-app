import React from 'react';
import { StyleSheet, View } from 'react-native';

import { NestledText } from './NestledText';
import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';

export interface SectionProps {
  title?: string;
  accessory?: React.ReactNode;
  children: React.ReactNode;
}

export function Section({ title, accessory, children }: SectionProps) {
  const surface = useSurface();
  const rows = React.Children.toArray(children).filter(Boolean);

  if (rows.length === 0) return null;

  return (
    <View style={styles.section}>
      {title ? (
        <View style={styles.titleRow}>
          <NestledText variant="heading" style={styles.title}>
            {title}
          </NestledText>
          {accessory}
        </View>
      ) : null}
      <View style={[styles.card, { backgroundColor: surface.card }]}>
        {rows.map((row, index) => (
          <React.Fragment key={index}>
            {index > 0 ? (
              <View
                testID="section-line"
                style={[styles.line, { backgroundColor: surface.line }]}
              />
            ) : null}
            {row}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: layout.section.titleToCard,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: layout.section.titleLine,
  },
  title: {
    flex: 1,
  },
  card: {
    borderRadius: radius.card,
    paddingHorizontal: layout.section.cardSides,
    overflow: 'hidden',
  },
  line: {
    height: layout.border.thin,
  },
});
