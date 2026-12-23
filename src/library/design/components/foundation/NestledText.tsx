import React from 'react';
import { StyleSheet, Text, type TextProps, type TextStyle } from 'react-native';

import { withRupeeSign } from './rupeeSign';
import { useTextScalePreview } from './TextScalePreview';
import { useSurface } from '../../surface/useSurface';
import {
  headroomFor,
  speaksAsTheApp,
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

function numberOr(value: unknown): number {
  return typeof value === 'number' ? value : 0;
}

export function NestledText({
  children,
  variant = 'body',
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

  const shownFontSize = variantStyle.fontSize * appliedPreviewScale;
  const givenStyle = StyleSheet.flatten(style) ?? {};
  const headroom =
    headroomFor(
      variantStyle.fontFamily,
      givenStyle.fontSize ?? shownFontSize,
      givenStyle.lineHeight ?? variantStyle.lineHeight * appliedPreviewScale,
    ) * largestScale;
  const headroomStyle =
    headroom > 0
      ? {
          paddingTop: numberOr(givenStyle.paddingTop) + headroom,
          marginTop: numberOr(givenStyle.marginTop) - headroom,
        }
      : null;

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
        headroomStyle,
      ]}
      {...props}
    >
      {speaksAsTheApp(variant) ? withRupeeSign(children, shownFontSize) : children}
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
