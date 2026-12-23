import React from 'react';
import { Image, Pressable, StyleSheet } from 'react-native';

import Animated from 'react-native-reanimated';

import { usePop } from '@/library/design/motion/usePop';

const COIN_IMAGE = require('@assets/objects/coin.png');

const WHOLE_COIN_SIZE = 168;
const HALF_COIN_SIZE = 124;
const COIN_GAP = 22;

interface CoinTrackProps {
  isSplit: boolean;
  onPress: () => void;
}

export function CoinTrack({ isSplit, onPress }: CoinTrackProps) {
  const popStyle = usePop(isSplit);

  return (
    <Animated.View style={popStyle}>
      <Pressable
        style={styles.coins}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={isSplit ? 'Two coins, one each' : 'One coin, the whole shop'}
        accessibilityHint={isSplit ? 'Puts the coin back together' : 'Splits the coin in two'}
      >
        {isSplit ? (
          <>
            <Image source={COIN_IMAGE} style={styles.halfCoin} />
            <Image source={COIN_IMAGE} style={styles.halfCoin} />
          </>
        ) : (
          <Image source={COIN_IMAGE} style={styles.wholeCoin} />
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  coins: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: COIN_GAP,
  },
  wholeCoin: {
    width: WHOLE_COIN_SIZE,
    height: WHOLE_COIN_SIZE,
  },
  halfCoin: {
    width: HALF_COIN_SIZE,
    height: HALF_COIN_SIZE,
  },
});
