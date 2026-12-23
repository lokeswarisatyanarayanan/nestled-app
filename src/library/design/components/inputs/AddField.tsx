import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import Animated from 'react-native-reanimated';

import { haptics } from '@/library/haptics/haptics';
import { sounds } from '@/library/sound/sounds';

import { PlusIcon } from '../../icons/PlusIcon';
import { usePressScale } from '../../motion/usePressScale';
import { useSurface } from '../../surface/useSurface';
import { colors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { shadows } from '../../theme/shadows';
import { spacing } from '../../theme/spacing';
import { textVariants, typography } from '../../theme/typography';
import { NestledText } from '../foundation/NestledText';

const KEY_IMAGE = require('@assets/objects/key.png');

const MAXIMUM_LENGTH = 40;

export interface AddFieldProps {
  label: string;
  value: string;
  placeholder: string;
  onChangeText: (text: string) => void;
  onAdd: () => void;
  onFocus?: TextInputProps['onFocus'];
  onBlur?: TextInputProps['onBlur'];
  addAccessibilityLabel?: string;
}

export function AddField({
  label,
  value,
  placeholder,
  onChangeText,
  onAdd,
  onFocus,
  onBlur,
  addAccessibilityLabel = 'Add it',
}: AddFieldProps) {
  const surface = useSurface();
  const [isFocused, setIsFocused] = useState(false);
  const { animatedStyle, onPressIn, onPressOut } = usePressScale();

  return (
    <View style={styles.container}>
      <NestledText variant="label">{label}</NestledText>
      <View
        style={[
          styles.field,
          {
            backgroundColor: surface.field,
            borderColor: isFocused ? surface.text : surface.fieldBorder,
          },
          isFocused && styles.fieldFocused,
        ]}
      >
        <TextInput
          style={[styles.input, { color: surface.text }]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={surface.placeholder}
          maxLength={MAXIMUM_LENGTH}
          returnKeyType="done"
          onSubmitEditing={onAdd}
          submitBehavior="submit"
          onFocus={event => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={event => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          accessibilityLabel={label}
          maxFontSizeMultiplier={typography.maxFontSizeMultiplier.title}
        />
        <Animated.View style={animatedStyle}>
          <Pressable
            style={styles.key}
            onPress={onAdd}
            onPressIn={() => {
              haptics.medium();
              sounds.chrome();
              onPressIn();
            }}
            onPressOut={onPressOut}
            accessibilityRole="button"
            accessibilityLabel={addAccessibilityLabel}
          >
            <Image source={KEY_IMAGE} style={styles.keyImage} />
            <PlusIcon color={colors.keypad.keyText} />
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: layout.labelToField,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: layout.control.addField,
    borderWidth: layout.border.medium,
    borderRadius: radius.medium,
    paddingLeft: spacing.large,
    paddingRight: spacing.xsmall + spacing.xxsmall,
    ...shadows.fieldInset,
  },
  fieldFocused: {
    borderWidth: layout.border.active,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.medium,
    fontFamily: textVariants.fieldLarge.fontFamily,
    fontSize: textVariants.fieldLarge.fontSize,
  },
  key: {
    width: layout.control.addKey,
    height: layout.control.addKey,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: layout.control.addKey,
    height: layout.control.addKey,
  },
});
