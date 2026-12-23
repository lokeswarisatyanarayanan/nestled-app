import React from 'react';
import { StyleSheet, Text, type TextProps, type TextStyle } from 'react-native';

import { useTextScalePreview } from './TextScalePreview';
import { useSurface } from '../../surface/useSurface';
import {
  textVariants,
  titleVariantNames,
  typography,
  variantMaxFontSizeMultiplier,
  type TextVariantName,
} from '../../theme/typography';

export type TextVariant = TextVariantName;

export interface NestledTextProps extends TextProps {
  variant?: TextVariant;
  color?: string;
  align?: TextStyle['textAlign'];
  alignVertical?: TextStyle['textAlignVertical'];
  fontWeight?: TextStyle['fontWeight'];
  textTransform?: TextStyle['textTransform'];
  letterSpacing?: number;
  italic?: boolean;
  strike?: boolean;
}

export function NestledText({
  children,
  variant = 'body1',
  color,
  align = 'left',
  alignVertical,
  textTransform,
  letterSpacing,
  fontWeight,
  italic = false,
  strike = false,
  style,
  accessibilityRole,
  maxFontSizeMultiplier,
  ...props
}: NestledTextProps) {
  const surface = useSurface();
  const previewScale = useTextScalePreview();
  const variantStyle = textVariants[variant];
  const isTitle = titleVariantNames.includes(variant);
  const largestScale =
    maxFontSizeMultiplier ??
    variantMaxFontSizeMultiplier[variant] ??
    typography.maxFontSizeMultiplier.text;
  const appliedPreviewScale = Math.min(previewScale, largestScale);

  const previewStyle =
    appliedPreviewScale === 1
      ? null
      : {
          fontSize: variantStyle.fontSize * appliedPreviewScale,
          lineHeight: variantStyle.lineHeight * appliedPreviewScale,
        };

  return (
    <Text
      accessibilityRole={accessibilityRole ?? (isTitle ? 'header' : undefined)}
      maxFontSizeMultiplier={largestScale}
      style={[
        variantStyle,
        previewStyle,
        { color: color ?? surface.text, textAlign: align },
        alignVertical ? { textAlignVertical: alignVertical } : null,
        textTransform ? { textTransform } : null,
        fontWeight ? { fontWeight } : null,
        letterSpacing === undefined ? null : { letterSpacing },
        italic && styles.italic,
        strike && styles.strike,
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  italic: {
    fontStyle: 'italic',
  },
  strike: {
    textDecorationLine: 'line-through',
  },
});
