import React from 'react';
import { Text } from 'react-native';

import { useTheme } from '@library/design/hooks';
import { textVariants, titleVariantNames, typography } from '@theme';

import { createTextStyles } from './styles';
import { NestledTextProps } from './types';

export const NestledText = ({
  children,
  variant = 'body1',
  color,
  align = 'left',
  alignVertical,
  textTransform = 'none',
  numberOfLines,
  letterSpacing,
  fontWeight,
  italic,
  style,
  accessibilityRole,
  maxFontSizeMultiplier,
  ...props
}: NestledTextProps) => {
  const theme = useTheme();
  const styles = createTextStyles(theme);

  const baseStyle = textVariants[variant];
  const isTitle = titleVariantNames.includes(variant);

  const dynamicStyles = {
    color: color ?? theme.colors.text.primary,
    textAlign: align,
    fontWeight,
    textAlignVertical: alignVertical,
    textTransform,
    ...(letterSpacing === undefined ? null : { letterSpacing }),
  };

  return (
    <Text
      accessibilityRole={accessibilityRole ?? (isTitle ? 'header' : undefined)}
      maxFontSizeMultiplier={
        maxFontSizeMultiplier ??
        (isTitle ? typography.maxFontSizeMultiplier.title : typography.maxFontSizeMultiplier.text)
      }
      numberOfLines={numberOfLines}
      style={[styles.base, baseStyle, italic && styles.italic, dynamicStyles, style]}
      {...props}
    >
      {children}
    </Text>
  );
};
