import React from 'react';
import { View, ActivityIndicator } from 'react-native';

import { NestledText } from '@components';

import { useLetters } from '../hook';
import { styles } from './styles';

export function LettersScreen() {
  const { isLoading } = useLetters();

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <NestledText variant="h2">Letters</NestledText>
    </View>
  );
}
