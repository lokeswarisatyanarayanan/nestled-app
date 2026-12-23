import React from 'react';
import { View } from 'react-native';

import { useStyles } from '../screen/styles';

interface OnboardingPaginationProps {
  totalSlides: number;
  currentIndex: number;
}

export function OnboardingPagination({ totalSlides, currentIndex }: OnboardingPaginationProps) {
  const { styles } = useStyles();

  return (
    <View style={styles.pagination}>
      {Array.from({ length: totalSlides }).map((_, index) => (
        <View key={index} style={[styles.dot, index === currentIndex && styles.dotActive]} />
      ))}
    </View>
  );
}
