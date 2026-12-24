import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ReceiptPrinter } from '@/library/design/components/feedback/ReceiptPrinter';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Page } from '@/library/design/components/foundation/Page';
import { layout } from '@/library/design/theme/constants';

import { useReadReceiptScreen } from './useReadReceiptScreen';

export function ReadReceiptScreen() {
  useReadReceiptScreen();

  return (
    <Page scrolls={false}>
      <View style={styles.middle} accessibilityRole="progressbar" accessible>
        <ReceiptPrinter />
        <NestledText variant="title" align="center">
          Reading your receipt
        </NestledText>
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  middle: {
    alignItems: 'center',
    paddingTop: layout.receiptPrinter.top,
    gap: layout.receiptPrinter.toWords,
  },
});
