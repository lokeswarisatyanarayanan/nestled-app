import React, { useCallback, useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import Animated from 'react-native-reanimated';

import { useShake } from '../../motion/useShake';
import { colors, surfaceColors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { shadows } from '../../theme/shadows';
import { spacing } from '../../theme/spacing';
import { ErrorNote } from '../feedback/ErrorNote';
import { NestledText } from '../foundation/NestledText';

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
  const [isFocused, setIsFocused] = useState(false);
  const hasError = Boolean(errorMessage);
  const shakeStyle = useShake(hasError);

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
    <View style={styles.container}>
      <NestledText variant="label" style={styles.label}>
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
              <NestledText variant="code" align="center" color={colors.label.text}>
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
      {errorMessage ? <ErrorNote text={errorMessage} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.large + spacing.xxsmall,
  },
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
    borderColor: surfaceColors.paper.fieldBorder,
    borderRadius: radius.medium,
    backgroundColor: colors.label.background,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.fieldInset,
  },
  cellActive: {
    borderWidth: layout.border.active,
    borderColor: colors.meaning.fine,
  },
  cellError: {
    borderWidth: layout.border.active,
    borderColor: colors.meaning.needsYou,
  },
  hiddenInput: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    opacity: 0.01,
    color: colors.transparent,
  },
});
