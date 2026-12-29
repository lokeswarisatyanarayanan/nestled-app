import React from 'react';
import { StyleSheet, View } from 'react-native';

import { HouseLoader } from './HouseLoader';
import { Page } from '../foundation/Page';

const LOADER_TOP_GAP = 130;

interface HouseLoaderPageProps {
  message: string;
}

export function HouseLoaderScreen({ message }: HouseLoaderPageProps) {
  return (
    <Page scrolls={false}>
      <View style={styles.loader}>
        <HouseLoader message={message} />
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  loader: {
    paddingTop: LOADER_TOP_GAP,
  },
});
