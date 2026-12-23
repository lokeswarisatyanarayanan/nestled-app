import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { NestledButton } from '@components/Core/NestledButton';
import { NestledText } from '@components/Core/NestledText';
import { GradientBackground } from '@library/design/components';
import { layout } from '@library/design/theme';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  interpolate,
  Extrapolation,
  type SharedValue,
} from 'react-native-reanimated';

import { OnboardingSlide } from '../components';
import type { OnboardingSlide as SlideType } from '../domain';
import { useOnboarding } from '../hook';
import { useStyles } from './styles';

const SCREEN_WIDTH = layout.screen.width;

interface AnimatedPaginationProps {
  totalSlides: number;
  scrollX: SharedValue<number>;
}

function AnimatedPagination({ totalSlides, scrollX }: AnimatedPaginationProps) {
  const { styles, theme } = useStyles();

  return (
    <View style={styles.pagination}>
      {Array.from({ length: totalSlides }).map((_, index) => {
        const animatedDotStyle = useAnimatedStyle(() => {
          const inputRange = [
            (index - 1) * SCREEN_WIDTH,
            index * SCREEN_WIDTH,
            (index + 1) * SCREEN_WIDTH,
          ];

          const width = interpolate(
            scrollX.value,
            inputRange,
            [
              layout.pagination.dot.size,
              layout.pagination.dot.activeWidth,
              layout.pagination.dot.size,
            ],
            Extrapolation.CLAMP,
          );

          const opacity = interpolate(
            scrollX.value,
            inputRange,
            [0.4, 1, 0.4],
            Extrapolation.CLAMP,
          );

          const backgroundColor =
            scrollX.value >= (index - 0.5) * SCREEN_WIDTH &&
            scrollX.value < (index + 0.5) * SCREEN_WIDTH
              ? theme.colors.button.primary
              : theme.colors.border.default;

          return {
            width,
            opacity,
            backgroundColor,
          };
        });

        return <Animated.View key={index} style={[styles.dot, animatedDotStyle]} />;
      })}
    </View>
  );
}

function OnboardingScreen() {
  const { styles } = useStyles();
  const insets = useSafeAreaInsets();
  const {
    flatListRef,
    isFirstSlide,
    isLastSlide,
    slides,
    handleNext,
    handlePrev,
    handleSkip,
    handleScroll,
  } = useOnboarding();

  const scrollX = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: event => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const renderSlide = ({ item, index }: { item: SlideType; index: number }) => {
    return <OnboardingSlide slide={item} index={index} scrollX={scrollX} />;
  };

  return (
    <GradientBackground>
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          {!isLastSlide && (
            <TouchableOpacity onPress={handleSkip}>
              <NestledText variant="body1" style={styles.skipText}>
                Skip
              </NestledText>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.galleryContainer}>
          <Animated.FlatList
            ref={flatListRef}
            data={slides}
            renderItem={renderSlide}
            keyExtractor={item => item.id}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={scrollHandler}
            onMomentumScrollEnd={handleScroll}
            scrollEventThrottle={16}
            decelerationRate="fast"
            snapToInterval={SCREEN_WIDTH}
            snapToAlignment="center"
            getItemLayout={(_, index) => ({
              length: SCREEN_WIDTH,
              offset: SCREEN_WIDTH * index,
              index,
            })}
          />
        </View>

        <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
          <AnimatedPagination totalSlides={slides.length} scrollX={scrollX} />
          <View style={styles.buttonRow}>
            {!isFirstSlide && (
              <NestledButton
                label="Back"
                variant="outlined"
                onPress={handlePrev}
                style={styles.backButton}
              />
            )}
            <NestledButton
              label={isLastSlide ? 'Start' : 'Next'}
              onPress={handleNext}
              style={isFirstSlide ? styles.fullWidthButton : styles.nextButton}
            />
          </View>
        </View>
      </View>
    </GradientBackground>
  );
}

export default OnboardingScreen;
