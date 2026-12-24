import React from 'react';
import {
  Pressable,
  StyleSheet,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import Animated from 'react-native-reanimated';

import { haptics, type HapticName } from '@/library/haptics/haptics';
import { sounds, type SoundName } from '@/library/sound/sounds';

import { usePressFeedback } from '../../motion/usePressFeedback';
import { useSurface } from '../../surface/useSurface';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type TouchableFeel = 'word' | 'button' | 'chip';

export interface TouchableProps extends Omit<PressableProps, 'style' | 'children'> {
  feel?: TouchableFeel;
  buzz?: HapticName | null;
  sound?: SoundName;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

const MOVES = { word: 'none', button: 'sink', chip: 'chip' } as const;

export function Touchable({
  feel = 'word',
  buzz = 'light',
  sound,
  style,
  onPress,
  onPressIn,
  onPressOut,
  children,
  ...props
}: TouchableProps) {
  const surface = useSurface();
  const feedback = usePressFeedback(MOVES[feel]);
  const cornerRadius = StyleSheet.flatten(style)?.borderRadius;

  return (
    <AnimatedPressable
      style={[style, feel === 'word' ? feedback.dimStyle : feedback.moveStyle]}
      onPress={event => {
        if (buzz) haptics[buzz]();
        if (sound) sounds[sound]();
        onPress?.(event);
      }}
      onPressIn={event => {
        feedback.onPressIn();
        onPressIn?.(event);
      }}
      onPressOut={event => {
        feedback.onPressOut();
        onPressOut?.(event);
      }}
      {...props}
    >
      {children}
      {feel === 'word' ? null : (
        <Animated.View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: surface.pressed, borderRadius: cornerRadius },
            feedback.shadeStyle,
          ]}
        />
      )}
    </AnimatedPressable>
  );
}
