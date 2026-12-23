import React, { useState } from 'react';
import { View, Text, TextInput } from 'react-native';

import { useTheme } from '@library/design/hooks';

import { createTextInputStyles } from './styles';
import { NestledTextInputProps } from './types';

export const NestledTextInput = ({
  label,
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
  ...props
}: NestledTextInputProps) => {
  const theme = useTheme();
  const styles = createTextInputStyles(theme);
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = (e: any) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  return (
    <View style={[styles.container, inputContainerStyle]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.inputWrapper, isFocused && styles.inputWrapperFocused]}>
        {leftIcon ? <View style={styles.icon}>{leftIcon}</View> : null}
        <TextInput
          style={[styles.input, style]}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.text.placeholder}
          value={value}
          onChangeText={onChangeText}
          editable={editable}
          multiline={multiline}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />
        {rightIcon ? <View style={styles.icon}>{rightIcon}</View> : null}
      </View>
    </View>
  );
};
