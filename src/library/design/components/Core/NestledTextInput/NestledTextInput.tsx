import React, { useState } from 'react';
import { View, Text, TextInput, type TextInputProps } from 'react-native';

import { useTheme } from '@library/design/hooks';

import { createTextInputStyles } from './styles';
import { NestledTextInputProps } from './types';

type FocusHandler = NonNullable<TextInputProps['onFocus']>;
type BlurHandler = NonNullable<TextInputProps['onBlur']>;

export const NestledTextInput = ({
  label,
  errorMessage,
  onDark = false,
  placeholder,
  value,
  onChangeText,
  editable = true,
  multiline = false,
  keyboardType = 'default',
  secureTextEntry = false,
  leftIcon,
  rightIcon,
  inputContainerStyle,
  style,
  onFocus,
  onBlur,
  accessibilityLabel,
  ...props
}: NestledTextInputProps) => {
  const theme = useTheme();
  const styles = createTextInputStyles(theme);
  const [isFocused, setIsFocused] = useState(false);
  const hasError = Boolean(errorMessage);

  const handleFocus: FocusHandler = event => {
    setIsFocused(true);
    onFocus?.(event);
  };

  const handleBlur: BlurHandler = event => {
    setIsFocused(false);
    onBlur?.(event);
  };

  return (
    <View style={[styles.container, inputContainerStyle]}>
      {label ? (
        <Text
          style={[styles.label, onDark && styles.labelOnDark]}
          maxFontSizeMultiplier={theme.typography.maxFontSizeMultiplier.text}
        >
          {label}
        </Text>
      ) : null}
      <View
        style={[
          styles.inputWrapper,
          onDark && styles.inputWrapperOnDark,
          isFocused && (onDark ? styles.inputWrapperFocusedOnDark : styles.inputWrapperFocused),
          hasError && styles.inputWrapperError,
        ]}
      >
        {leftIcon ? <View style={styles.icon}>{leftIcon}</View> : null}
        <TextInput
          style={[styles.input, onDark && styles.inputOnDark, style]}
          placeholder={placeholder}
          placeholderTextColor={
            onDark ? theme.colors.onInverse.placeholder : theme.colors.text.placeholder
          }
          value={value}
          onChangeText={onChangeText}
          editable={editable}
          multiline={multiline}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          onFocus={handleFocus}
          onBlur={handleBlur}
          accessibilityLabel={accessibilityLabel ?? label ?? placeholder}
          accessibilityHint={hasError ? (errorMessage ?? undefined) : undefined}
          accessibilityState={{ disabled: !editable }}
          maxFontSizeMultiplier={theme.typography.maxFontSizeMultiplier.title}
          {...props}
        />
        {rightIcon ? <View style={styles.icon}>{rightIcon}</View> : null}
      </View>
      {hasError ? (
        <View style={styles.errorRow} accessibilityRole="alert" accessibilityLiveRegion="polite">
          <View style={styles.errorBadge} accessibilityElementsHidden>
            <Text style={styles.errorBadgeText} allowFontScaling={false}>
              !
            </Text>
          </View>
          <Text
            style={[styles.errorText, onDark && styles.errorTextOnDark]}
            maxFontSizeMultiplier={theme.typography.maxFontSizeMultiplier.text}
          >
            {errorMessage}
          </Text>
        </View>
      ) : null}
    </View>
  );
};
