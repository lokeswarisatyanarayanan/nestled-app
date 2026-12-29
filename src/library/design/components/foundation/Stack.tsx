import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { layout } from '../../theme/constants';

export type StackGap = 'none' | 'together' | 'nextToEachOther' | 'differentParts';

interface StackProps {
  children: React.ReactNode;
  gap?: StackGap;
  sideBySide?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Stack({ children, gap = 'together', sideBySide = false, style }: StackProps) {
  return (
    <View style={[styles[gap], sideBySide ? styles.sideBySide : null, style]}>{children}</View>
  );
}

const styles = StyleSheet.create({
  none: {
    gap: 0,
  },
  together: {
    gap: layout.gap.together,
  },
  nextToEachOther: {
    gap: layout.gap.nextToEachOther,
  },
  differentParts: {
    gap: layout.gap.differentParts,
  },
  sideBySide: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
