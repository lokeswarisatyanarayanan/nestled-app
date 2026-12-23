import React from 'react';
import { StyleSheet, View } from 'react-native';

import { spacing } from '../../theme/spacing';

interface ButtonRowProps {
  children: React.ReactNode;
  wraps?: boolean;
}

export function ButtonRow({ children, wraps = false }: ButtonRowProps) {
  return (
    <View style={[styles.row, wraps && styles.wrapping]}>
      {React.Children.map(children, child =>
        child ? <View style={wraps ? null : styles.equalShare}>{child}</View> : null,
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.small + spacing.xxsmall,
    marginTop: spacing.medium + spacing.xxsmall,
  },
  wrapping: {
    flexWrap: 'wrap',
    gap: spacing.small,
    marginTop: spacing.medium,
  },
  equalShare: {
    flex: 1,
  },
});
