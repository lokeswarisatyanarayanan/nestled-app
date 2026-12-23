import React from 'react';
import { StyleSheet, View } from 'react-native';

import { NestledText } from './NestledText';
import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';
import { spacing } from '../../theme/spacing';

interface SectionHeadingProps {
  text: string;
}

export function SectionHeading({ text }: SectionHeadingProps) {
  const surface = useSurface();

  return (
    <View style={[styles.heading, { borderBottomColor: surface.text }]}>
      <NestledText variant="heading">{text}</NestledText>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    marginTop: spacing.xlarge,
    paddingBottom: spacing.xsmall + spacing.xxsmall,
    borderBottomWidth: layout.border.medium,
  },
});
