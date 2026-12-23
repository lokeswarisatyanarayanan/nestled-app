import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { animation, colors, layout, radius, shadows, spacing, typography } from '../../theme';
import { NestledText } from '../Core/NestledText';

const SHAKE_DISTANCE = 6;
const ACTIVE_BORDER_WIDTH = 2.5;

export interface CodeFieldProps {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  length: number;
  allowedCharacters: string;
  errorMessage?: string | null;
  autoFocus?: boolean;
}

export function CodeField({
  label,
  value,
  onChangeText,
  length,
  allowedCharacters,
  errorMessage,
  autoFocus = false,
}: CodeFieldProps) {
  const inputRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const reducedMotion = useReducedMotion();
  const [isFocused, setIsFocused] = useState(false);
  const shake = useSharedValue(0);
  const hasError = Boolean(errorMessage);

  useEffect(() => {
    if (!hasError || reducedMotion) return;
    const step = animation.duration.shake / 5;
    shake.value = withSequence(
      withTiming(-SHAKE_DISTANCE, { duration: step }),
      withTiming(SHAKE_DISTANCE, { duration: step }),
      withTiming(-SHAKE_DISTANCE, { duration: step }),
      withTiming(SHAKE_DISTANCE, { duration: step }),
      withTiming(0, { duration: step }),
    );
  }, [hasError, reducedMotion, shake]);

  const shakeStyle = useAnimatedStyle(() => ({ transform: [{ translateX: shake.value }] }));

  const handleChangeText = useCallback(
    (text: string) => {
      const cleaned = [...text.toUpperCase()]
        .filter(character => allowedCharacters.includes(character))
        .slice(0, length)
        .join('');
      onChangeText(cleaned);
    },
    [allowedCharacters, length, onChangeText],
  );

  const activeIndex = Math.min(length - 1, value.length);
  const cells = Array.from({ length }, (_, index) => value[index] ?? '');

  return (
    <View>
      <NestledText variant="heading" style={styles.label}>
        {label}
      </NestledText>
      <Animated.View style={shakeStyle}>
        <Pressable
          style={styles.cells}
          onPress={() => inputRef.current?.focus()}
          accessible={false}
        >
          {cells.map((character, index) => (
            <View
              key={index}
              style={[
                styles.cell,
                isFocused && index === activeIndex && styles.cellActive,
                hasError && styles.cellError,
              ]}
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
            >
              <NestledText variant="code" align="center">
                {character}
              </NestledText>
            </View>
          ))}
          <TextInput
            ref={inputRef}
            value={value}
            onChangeText={handleChangeText}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            maxLength={length}
            autoCapitalize="characters"
            autoCorrect={false}
            autoComplete="off"
            autoFocus={autoFocus}
            caretHidden
            style={styles.hiddenInput}
            accessibilityLabel={label}
            accessibilityHint={
              hasError ? (errorMessage ?? undefined) : `${length} letters or numbers`
            }
            accessibilityValue={{ text: value.split('').join(' ') }}
          />
        </Pressable>
      </Animated.View>
      {hasError ? (
        <NestledText
          variant="body2"
          color={colors.meaning.needsYou}
          style={styles.error}
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
        >
          {errorMessage}
        </NestledText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    marginBottom: spacing.xsmall + spacing.xxsmall,
  },
  cells: {
    flexDirection: 'row',
    gap: spacing.small,
  },
  cell: {
    flex: 1,
    height: layout.control.codeCell,
    borderWidth: layout.border.medium,
    borderColor: colors.border.field,
    borderRadius: radius.medium,
    backgroundColor: colors.background.field,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.fieldInset,
  },
  cellActive: {
    borderWidth: ACTIVE_BORDER_WIDTH,
    borderColor: colors.border.active,
  },
  cellError: {
    borderWidth: ACTIVE_BORDER_WIDTH,
    borderColor: colors.meaning.needsYou,
  },
  hiddenInput: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    opacity: 0.01,
    color: colors.palette.transparent,
  },
  error: {
    marginTop: spacing.small + spacing.xxsmall,
    fontFamily: typography.fonts.primary.semiBold,
  },
});
