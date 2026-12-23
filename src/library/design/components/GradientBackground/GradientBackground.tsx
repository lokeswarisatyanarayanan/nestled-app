import React from 'react';
import { StyleSheet, type ViewStyle } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

import { colors } from '../../theme/colors';

interface GradientBackgroundProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export function GradientBackground({ children, style }: GradientBackgroundProps) {
  return (
    <LinearGradient
      colors={colors.gradient.background}
      locations={colors.gradient.locations}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={[styles.gradient, style]}
    >
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
});
