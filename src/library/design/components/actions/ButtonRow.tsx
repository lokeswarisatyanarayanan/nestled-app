import React from 'react';
import { StyleSheet, View } from 'react-native';

import { layout } from '../../theme/constants';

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
    gap: layout.betweenButtons,
  },
  wrapping: {
    flexWrap: 'wrap',
    gap: layout.betweenButtons,
  },
  equalShare: {
    flex: 1,
  },
});
