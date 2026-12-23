import { useRef, useState, useCallback } from 'react';
import { FlatList } from 'react-native';

import { useRouter } from 'expo-router';

import { layout } from '@library/design/theme';
import { useAppStore } from '@src/state';

import { ONBOARDING_SLIDES } from '../data';

const SCREEN_WIDTH = layout.screen.width;

export function useOnboarding() {
  const router = useRouter();
  const setOnboarded = useAppStore(state => state.app.setOnboarded);

  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const isFirstSlide = currentIndex === 0;
  const isLastSlide = currentIndex === ONBOARDING_SLIDES.length - 1;

  const handleNext = useCallback(() => {
    if (isLastSlide) {
      setOnboarded(true);
      router.replace('/(unauthenticated)/login');
    } else {
      flatListRef.current?.scrollToOffset({
        offset: (currentIndex + 1) * SCREEN_WIDTH,
        animated: true,
      });
    }
  }, [currentIndex, isLastSlide, setOnboarded, router]);

  const handlePrev = useCallback(() => {
    if (!isFirstSlide) {
      flatListRef.current?.scrollToOffset({
        offset: (currentIndex - 1) * SCREEN_WIDTH,
        animated: true,
      });
    }
  }, [currentIndex, isFirstSlide]);

  const handleSkip = useCallback(() => {
    setOnboarded(true);
    router.replace('/(unauthenticated)/login');
  }, [setOnboarded, router]);

  const handleScroll = useCallback(
    (event: { nativeEvent: { contentOffset: { x: number } } }) => {
      const slideIndex = Math.round(event.nativeEvent.contentOffset.x / SCREEN_WIDTH);
      if (slideIndex !== currentIndex) {
        setCurrentIndex(slideIndex);
      }
    },
    [currentIndex],
  );

  return {
    currentIndex,
    flatListRef,
    isFirstSlide,
    isLastSlide,
    slides: ONBOARDING_SLIDES,
    handleNext,
    handlePrev,
    handleSkip,
    handleScroll,
  };
}
