import React from 'react';
import { View } from 'react-native';

import Animated, {
  useAnimatedStyle,
  interpolate,
  Extrapolation,
  type SharedValue,
} from 'react-native-reanimated';

import { NestledText } from '@components/Core/NestledText';
import { layout } from '@library/design/theme';

import type { IllustrationType, OnboardingSlide as SlideType } from '../domain';
import { WelcomeIllustration, ListIllustration, InventoryIllustration } from './illustrations';
import { useComponentStyles } from './styles';
import { useStyles } from '../screen/styles';

const SCREEN_WIDTH = layout.screen.width;

interface OnboardingSlideProps {
  slide: SlideType;
  index: number;
  scrollX: SharedValue<number>;
}

const ALL_ILLUSTRATIONS: IllustrationType[] = ['welcome', 'list', 'inventory'];

export function OnboardingSlide({ slide, index, scrollX }: OnboardingSlideProps) {
  const { styles, ILLUSTRATION_SIZE, ILLUSTRATION_OVERLAP } = useStyles();
  const { illustration } = useComponentStyles();
  const sideSize = ILLUSTRATION_SIZE * layout.illustration.sideRatio;

  const currentIndex = ALL_ILLUSTRATIONS.indexOf(slide.illustrationType);
  const leftIndex = (currentIndex - 1 + ALL_ILLUSTRATIONS.length) % ALL_ILLUSTRATIONS.length;
  const rightIndex = (currentIndex + 1) % ALL_ILLUSTRATIONS.length;

  const leftIllustration = ALL_ILLUSTRATIONS[leftIndex];
  const rightIllustration = ALL_ILLUSTRATIONS[rightIndex];

  const inputRange = [(index - 1) * SCREEN_WIDTH, index * SCREEN_WIDTH, (index + 1) * SCREEN_WIDTH];

  const animatedIllustrationStyle = useAnimatedStyle(() => {
    const scale = interpolate(scrollX.value, inputRange, [0.85, 1, 0.85], Extrapolation.CLAMP);
    const rotate = interpolate(scrollX.value, inputRange, [-3, 0, 3], Extrapolation.CLAMP);

    return {
      transform: [{ scale }, { rotate: `${rotate}deg` }],
    };
  });

  const animatedTextStyle = useAnimatedStyle(() => {
    const opacity = interpolate(scrollX.value, inputRange, [0, 1, 0], Extrapolation.CLAMP);
    const translateY = interpolate(scrollX.value, inputRange, [20, 0, 20], Extrapolation.CLAMP);

    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  const animatedLeftStyle = useAnimatedStyle(() => {
    const translateX = interpolate(scrollX.value, inputRange, [-30, 0, 30], Extrapolation.CLAMP);
    const scale = interpolate(scrollX.value, inputRange, [0.8, 1, 0.8], Extrapolation.CLAMP);
    const opacity = interpolate(scrollX.value, inputRange, [0, 0.35, 0], Extrapolation.CLAMP);

    return {
      opacity,
      transform: [{ translateX }, { scale }],
    };
  });

  const animatedRightStyle = useAnimatedStyle(() => {
    const translateX = interpolate(scrollX.value, inputRange, [30, 0, -30], Extrapolation.CLAMP);
    const scale = interpolate(scrollX.value, inputRange, [0.8, 1, 0.8], Extrapolation.CLAMP);
    const opacity = interpolate(scrollX.value, inputRange, [0, 0.35, 0], Extrapolation.CLAMP);

    return {
      opacity,
      transform: [{ translateX }, { scale }],
    };
  });

  function getIllustration(type: IllustrationType, size: number) {
    switch (type) {
      case 'welcome':
        return <WelcomeIllustration size={size} cardStyle={illustration.card} />;
      case 'list':
        return <ListIllustration size={size} cardStyle={illustration.card} />;
      case 'inventory':
        return <InventoryIllustration size={size} cardStyle={illustration.card} />;
      default:
        return <WelcomeIllustration size={size} cardStyle={illustration.card} />;
    }
  }

  return (
    <View style={styles.slide}>
      <View style={styles.illustrationRow}>
        <Animated.View
          style={[
            styles.sideIllustration,
            { marginRight: -ILLUSTRATION_OVERLAP },
            animatedLeftStyle,
          ]}
        >
          {getIllustration(leftIllustration, sideSize)}
        </Animated.View>

        <Animated.View style={[styles.centerIllustration, animatedIllustrationStyle]}>
          {getIllustration(slide.illustrationType, ILLUSTRATION_SIZE)}
        </Animated.View>

        <Animated.View
          style={[
            styles.sideIllustration,
            { marginLeft: -ILLUSTRATION_OVERLAP },
            animatedRightStyle,
          ]}
        >
          {getIllustration(rightIllustration, sideSize)}
        </Animated.View>
      </View>

      <Animated.View style={[styles.textContainer, animatedTextStyle]}>
        <NestledText variant="h2" style={styles.title}>
          {slide.title}
        </NestledText>
        <NestledText variant="body1" style={styles.subtitle}>
          {slide.subtitle}
        </NestledText>
      </Animated.View>
    </View>
  );
}
