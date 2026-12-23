import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import Animated from 'react-native-reanimated';

import { haptics } from '@/library/haptics/haptics';
import { sounds } from '@/library/sound/sounds';

import { BackspaceIcon } from '../../icons/BackspaceIcon';
import { usePressScale } from '../../motion/usePressScale';
import { colors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { NestledText } from '../foundation/NestledText';

const KEY_IMAGE = require('@assets/objects/key.png');

export type KeypadKey = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '.' | 'delete';

type KeypadSlot = KeypadKey | null;

const KEY_LABELS: Partial<Record<KeypadKey, string>> = { '.': 'Point', delete: 'Delete' };

interface ChromeKeyProps {
  keypadKey: KeypadSlot;
  onPress: (key: KeypadKey) => void;
}

function ChromeKey({ keypadKey, onPress }: ChromeKeyProps) {
  const { animatedStyle, onPressIn, onPressOut } = usePressScale();

  if (keypadKey === null) {
    return <View style={styles.key} />;
  }

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        style={styles.key}
        onPress={() => onPress(keypadKey)}
        onPressIn={() => {
          haptics.key();
          sounds.key();
          onPressIn();
        }}
        onPressOut={onPressOut}
        accessibilityRole="button"
        accessibilityLabel={KEY_LABELS[keypadKey] ?? keypadKey}
      >
        <Image source={KEY_IMAGE} style={styles.keyImage} />
        {keypadKey === 'delete' ? (
          <BackspaceIcon color={colors.keypad.keyText} />
        ) : (
          <NestledText variant="keypadKey" color={colors.keypad.keyText}>
            {keypadKey}
          </NestledText>
        )}
      </Pressable>
    </Animated.View>
  );
}

export interface ChromeKeypadProps {
  label: string;
  displayText: string;
  placeholder: string;
  errorMessage?: string | null;
  showsPointKey?: boolean;
  onKeyPress: (key: KeypadKey) => void;
}

export function ChromeKeypad({
  label,
  displayText,
  placeholder,
  errorMessage,
  showsPointKey = false,
  onKeyPress,
}: ChromeKeypadProps) {
  const isEmpty = displayText === '';
  const showsError = isEmpty && Boolean(errorMessage);
  const emptyText = showsError ? errorMessage : placeholder;
  const slots: KeypadSlot[] = [
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    showsPointKey ? '.' : null,
    '0',
    'delete',
  ];

  return (
    <View style={styles.wall}>
      <LinearGradient
        colors={colors.keypad.plate}
        locations={colors.keypad.plateLocations}
        start={{ x: 0.4, y: 0 }}
        end={{ x: 0.6, y: 1 }}
        style={styles.plate}
      >
        <View
          style={[styles.display, showsError ? styles.displayWithError : null]}
          accessible
          accessibilityRole="text"
          accessibilityLabel={`${label}: ${isEmpty ? (showsError ? emptyText : 'empty') : displayText}`}
          accessibilityLiveRegion="polite"
        >
          <NestledText
            variant={isEmpty ? 'keypadHint' : 'keypadDisplay'}
            color={isEmpty && !showsError ? colors.keypad.displayEmpty : colors.keypad.displayText}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            {isEmpty ? emptyText : displayText}
          </NestledText>
        </View>
        <View style={styles.keys}>
          {slots.map((slot, index) => (
            <View key={slot ?? `blank-${index}`} style={styles.keyCell}>
              <ChromeKey keypadKey={slot} onPress={onKeyPress} />
            </View>
          ))}
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wall: {
    marginHorizontal: -layout.screenPadding,
    paddingTop: spacing.large,
    paddingBottom: spacing.large + spacing.xxsmall,
    paddingHorizontal: layout.screenPadding,
    backgroundColor: colors.keypad.wall,
  },
  plate: {
    borderRadius: radius.large + 2,
    borderWidth: layout.keypad.frame,
    borderColor: colors.keypad.outline,
    padding: spacing.medium,
    overflow: 'hidden',
  },
  display: {
    height: layout.keypad.display,
    borderRadius: radius.small + 1,
    borderWidth: layout.border.thick,
    borderColor: colors.keypad.displayRim,
    backgroundColor: colors.keypad.display,
    paddingHorizontal: spacing.large,
    justifyContent: 'center',
  },
  displayWithError: {
    backgroundColor: colors.keypad.wall,
  },
  keys: {
    marginTop: spacing.medium,
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: spacing.small - 1,
  },
  keyCell: {
    width: '33.333%',
    alignItems: 'center',
  },
  key: {
    width: layout.keypad.key,
    height: layout.keypad.key,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: layout.keypad.key,
    height: layout.keypad.key,
  },
});
