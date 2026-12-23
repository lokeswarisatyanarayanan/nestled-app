import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

import {
  NestledTextInput as CurrentNestledTextInput,
  type NestledTextInputProps as CurrentNestledTextInputProps,
} from '../../inputs/NestledTextInput';

interface OldNestledTextInputProps extends Omit<CurrentNestledTextInputProps, 'label'> {
  label?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  inputContainerStyle?: StyleProp<ViewStyle>;
}

export function NestledTextInput({
  label,
  placeholder,
  leftIcon: _leftIcon,
  rightIcon: _rightIcon,
  inputContainerStyle: _inputContainerStyle,
  ...props
}: OldNestledTextInputProps) {
  return (
    <CurrentNestledTextInput
      label={label ?? placeholder ?? ''}
      placeholder={placeholder}
      {...props}
    />
  );
}
