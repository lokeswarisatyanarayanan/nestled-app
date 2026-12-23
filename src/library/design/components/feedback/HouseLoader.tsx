import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { ReelLoader } from './ReelLoader';
import { spacing } from '../../theme/spacing';
import { NestledText } from '../foundation/NestledText';

const FRAME_IMAGE = require('@assets/objects/frame.png');

const DESIGN_FRAME_SIZE = 190;
const DESIGN_REEL_SIZE = 55;
const DESIGN_REEL_TOP = 94;
const DESIGN_LEFT_REEL_LEFT = 34;
const DESIGN_RIGHT_REEL_LEFT = 101;

interface HouseLoaderProps {
  message: string;
  size?: number;
}

export function HouseLoader({ message, size = DESIGN_FRAME_SIZE }: HouseLoaderProps) {
  const scale = size / DESIGN_FRAME_SIZE;
  const reelSize = Math.round(DESIGN_REEL_SIZE * scale);
  const reelTop = DESIGN_REEL_TOP * scale;

  return (
    <View
      style={styles.container}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={message}
      accessibilityState={{ busy: true }}
    >
      <View style={{ width: size, height: size }}>
        <Image source={FRAME_IMAGE} style={{ width: size, height: size }} />
        <View style={[styles.reel, { top: reelTop, left: DESIGN_LEFT_REEL_LEFT * scale }]}>
          <ReelLoader size={reelSize} />
        </View>
        <View style={[styles.reel, { top: reelTop, left: DESIGN_RIGHT_REEL_LEFT * scale }]}>
          <ReelLoader size={reelSize} />
        </View>
      </View>
      <NestledText variant="loaderMessage" align="center">
        {message}
      </NestledText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: spacing.large,
  },
  reel: {
    position: 'absolute',
  },
});
