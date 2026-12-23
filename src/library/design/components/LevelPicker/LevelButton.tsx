import React, { useCallback } from 'react';
import { Image, Pressable, StyleSheet } from 'react-native';

import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { haptics } from '@/library/haptics';

import { IDLE_APPEARANCE, LEVEL_APPEARANCE, type Level } from './levels';
import { useChangeAfterMount } from '../../hooks/useChangeAfterMount';
import { animation, radius } from '../../theme';

const REEL_HUB_IMAGE = require('@assets/objects/reel.png');

const BUTTON_WIDTH = 56;
const BUTTON_HEIGHT = 58;
const WELL_SIZE = 44;
const HUB_SIZE = 20;
const TURN_START_DEGREES = -150;

interface LevelButtonProps {
  level: Level;
  selected: boolean;
  itemName: string;
  onSelect: (level: Level) => void;
}

export function LevelButton({ level, selected, itemName, onSelect }: LevelButtonProps) {
  const reducedMotion = useReducedMotion();
  const rotation = useSharedValue(0);
  const appearance = LEVEL_APPEARANCE[level];

  useChangeAfterMount(selected, isSelected => {
    if (!isSelected || reducedMotion) return;
    rotation.value = TURN_START_DEGREES;
    rotation.value = withTiming(0, {
      duration: animation.duration.turn,
      easing: Easing.out(Easing.cubic),
    });
  });

  const wellStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const handlePress = useCallback(() => {
    haptics.select();
    onSelect(level);
  }, [level, onSelect]);

  const background = selected ? appearance.background : IDLE_APPEARANCE.background;
  const outline = selected ? appearance.outline : IDLE_APPEARANCE.outline;
  const reel = selected ? appearance.reel : IDLE_APPEARANCE.reel;

  return (
    <Pressable
      onPress={handlePress}
      style={[styles.button, { backgroundColor: background }]}
      accessibilityRole="radio"
      accessibilityLabel={`${itemName}: ${appearance.label}`}
      accessibilityState={{ selected, checked: selected }}
    >
      <Animated.View
        style={[styles.well, { opacity: selected ? 1 : IDLE_APPEARANCE.opacity }, wellStyle]}
      >
        <Svg width={WELL_SIZE} height={WELL_SIZE} viewBox="0 0 44 44" style={styles.fill}>
          <Circle cx={22} cy={22} r={20.5} fill={background} stroke={outline} strokeWidth={1.6} />
          <Circle cx={22} cy={22} r={appearance.reelRadius} fill={reel} />
        </Svg>
        <Image source={REEL_HUB_IMAGE} style={styles.hub} />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: BUTTON_WIDTH,
    height: BUTTON_HEIGHT,
    borderRadius: radius.medium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  well: {
    width: WELL_SIZE,
    height: WELL_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
  hub: {
    width: HUB_SIZE,
    height: HUB_SIZE,
  },
});

export const LEVEL_BUTTON_WIDTH = BUTTON_WIDTH;
