import React, { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import Animated from 'react-native-reanimated';

import { ConfirmedIcon } from '../../icons/SmallTickIcon';
import { usePop } from '../../motion/usePop';
import { useShake } from '../../motion/useShake';
import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { shadows } from '../../theme/shadows';
import { spacing } from '../../theme/spacing';
import { textVariants, typography } from '../../theme/typography';
import { ErrorNote } from '../feedback/ErrorNote';
import { NestledText } from '../foundation/NestledText';

type FocusHandler = NonNullable<TextInputProps['onFocus']>;
type BlurHandler = NonNullable<TextInputProps['onBlur']>;

export interface TextInputSideAction {
  label: string;
  accessibilityLabel: string;
  onPress: () => void;
}

export interface NestledTextInputProps extends TextInputProps {
  label: string;
  errorMessage?: string | null;
  isConfirmed?: boolean;
  sideAction?: TextInputSideAction;
}

export function NestledTextInput({
  label,
  errorMessage,
  isConfirmed = false,
  sideAction,
  editable = true,
  style,
  onFocus,
  onBlur,
  accessibilityLabel,
  ...props
}: NestledTextInputProps) {
  const surface = useSurface();
  const [isFocused, setIsFocused] = useState(false);
  const hasError = Boolean(errorMessage);
  const shakeStyle = useShake(hasError);
  const confirmedStyle = usePop(isConfirmed);

  const handleFocus: FocusHandler = event => {
    setIsFocused(true);
    onFocus?.(event);
  };

  const handleBlur: BlurHandler = event => {
    setIsFocused(false);
    onBlur?.(event);
  };

  const borderColor = hasError ? surface.needsYou : isFocused ? surface.text : surface.fieldBorder;

  return (
    <Animated.View style={[styles.container, shakeStyle]}>
      <NestledText variant="label" style={styles.label}>
        {label}
      </NestledText>
      <View
        style={[
          styles.field,
          { backgroundColor: surface.field, borderColor },
          (isFocused || hasError) && styles.fieldEmphasised,
        ]}
      >
        <TextInput
          style={[styles.input, { color: surface.text }, style]}
          placeholderTextColor={surface.placeholder}
          editable={editable}
          onFocus={handleFocus}
          onBlur={handleBlur}
          accessibilityLabel={accessibilityLabel ?? label}
          accessibilityHint={hasError ? (errorMessage ?? undefined) : undefined}
          accessibilityState={{ disabled: !editable }}
          maxFontSizeMultiplier={typography.maxFontSizeMultiplier.control}
          {...props}
        />
        {isConfirmed && !sideAction ? (
          <Animated.View style={confirmedStyle} accessibilityElementsHidden>
            <ConfirmedIcon fillColor={surface.text} tickColor={surface.background} />
          </Animated.View>
        ) : null}
        {sideAction ? (
          <Pressable
            style={styles.sideAction}
            onPress={sideAction.onPress}
            accessibilityRole="button"
            accessibilityLabel={sideAction.accessibilityLabel}
          >
            <NestledText variant="buttonSmall" color={surface.needsYou}>
              {sideAction.label}
            </NestledText>
          </Pressable>
        ) : null}
      </View>
      {errorMessage ? <ErrorNote text={errorMessage} /> : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.large + spacing.xxsmall,
  },
  label: {
    marginBottom: spacing.xsmall + spacing.xxsmall,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: layout.control.field,
    borderWidth: layout.border.medium,
    borderRadius: radius.medium,
    paddingLeft: spacing.medium + spacing.xxsmall,
    paddingRight: spacing.xsmall,
    ...shadows.fieldInset,
  },
  fieldEmphasised: {
    borderWidth: layout.border.active,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.medium,
    fontFamily: textVariants.field.fontFamily,
    fontSize: textVariants.field.fontSize,
  },
  sideAction: {
    minHeight: layout.control.small,
    minWidth: layout.touchTarget.minimum,
    paddingHorizontal: spacing.medium,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
