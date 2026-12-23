import React from 'react';
import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { surfaceColors, type SurfaceName } from '../../theme/colors';

const PAPER_IMAGE = require('@assets/objects/paper.jpg');

export type BackgroundTone = SurfaceName;

interface PaperBackgroundProps {
  children: React.ReactNode;
  tone?: BackgroundTone;
  style?: StyleProp<ViewStyle>;
}

export function PaperBackground({ children, tone = 'paper', style }: PaperBackgroundProps) {
  return (
    <View style={[styles.root, tone === 'ink' ? styles.ink : styles.paper, style]}>
      {tone === 'paper' ? (
        <Image
          source={PAPER_IMAGE}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
          accessible={false}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        />
      ) : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  paper: {
    backgroundColor: surfaceColors.paper.background,
  },
  ink: {
    backgroundColor: surfaceColors.ink.background,
  },
});
