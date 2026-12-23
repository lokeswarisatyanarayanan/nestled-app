import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import Animated from 'react-native-reanimated';

import { haptics } from '@/library/haptics/haptics';
import { sounds } from '@/library/sound/sounds';

import { TransportIcon, type TransportIconName } from '../../icons/TransportIcon';
import { usePressScale } from '../../motion/usePressScale';
import { colors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { spacing } from '../../theme/spacing';
import { NestledText } from '../foundation/NestledText';

const DECK_IMAGE = require('@assets/objects/deck.png');

export interface DeckKey {
  label: string;
  icon: TransportIconName;
  tone: 'fine' | 'needsYou';
  onPress: () => void;
}

function DeckKeyButton({ label, icon, tone, onPress }: DeckKey) {
  const { animatedStyle, onPressIn, onPressOut } = usePressScale();

  return (
    <Animated.View style={[styles.keyWrapper, animatedStyle]}>
      <Pressable
        style={styles.key}
        onPress={onPress}
        onPressIn={() => {
          haptics.medium();
          sounds.deck();
          onPressIn();
        }}
        onPressOut={onPressOut}
        accessibilityRole="button"
        accessibilityLabel={label}
      >
        <Image source={DECK_IMAGE} style={styles.keyImage} resizeMode="stretch" />
        <TransportIcon
          name={icon}
          color={tone === 'needsYou' ? colors.meaning.needsYou : colors.meaning.fine}
        />
        <NestledText variant="button" color={colors.meaning.fine}>
          {label}
        </NestledText>
      </Pressable>
    </Animated.View>
  );
}

interface DeckKeysProps {
  keys: [DeckKey, DeckKey];
}

export function DeckKeys({ keys }: DeckKeysProps) {
  return (
    <View style={styles.row}>
      {keys.map(deckKey => (
        <DeckKeyButton key={deckKey.label} {...deckKey} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.medium,
  },
  keyWrapper: {
    flex: 1,
  },
  key: {
    height: layout.deckKey.height,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.small + 1,
  },
  keyImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: layout.deckKey.height,
  },
});
