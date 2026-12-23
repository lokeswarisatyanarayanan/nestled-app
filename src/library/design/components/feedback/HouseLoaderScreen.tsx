import React from 'react';
import { StyleSheet, View } from 'react-native';

import { HouseLoader } from './HouseLoader';
import { Screen } from '../foundation/Screen';

const LOADER_TOP_GAP = 130;

interface HouseLoaderScreenProps {
  message: string;
}

export function HouseLoaderScreen({ message }: HouseLoaderScreenProps) {
  return (
    <Screen scrolls={false}>
      <View style={styles.loader}>
        <HouseLoader message={message} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  loader: {
    paddingTop: LOADER_TOP_GAP,
  },
});
