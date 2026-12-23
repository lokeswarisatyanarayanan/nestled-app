import { getLineHeight } from '../utils/';

export const typography = {
  fonts: {
    title: 'IMFellDWPica_400Regular',
    primary: {
      regular: 'DMSans_400Regular',
      medium: 'DMSans_500Medium',
      semiBold: 'DMSans_600SemiBold',
      bold: 'DMSans_700Bold',
      extraBold: 'DMSans_700Bold',
    },
    handwriting: 'NanumPenScript_400Regular',
  },
  sizes: {
    xxsmall: 13,
    xsmall: 14,
    small: 15,
    medium: 16,
    large: 17,
    xlarge: 18,
    xxlarge: 24,
    xxxlarge: 30,
    title: 42,
    titleLarge: 56,
    display: 84,
    handwriting: 27,
    code: 48,
  },
  lineHeights: {
    title: 1.02,
    tight: 1.2,
    normal: 1.38,
    loose: 1.5,
    display: 78,
  },
  letterSpacings: {
    title: -0.8,
    tight: -0.5,
    normal: 0,
    wide: 0.5,
  },
  maxFontSizeMultiplier: {
    text: 2,
    title: 1.3,
  },
};

const titleVariant = (fontSize: number) => ({
  fontFamily: typography.fonts.title,
  fontSize,
  lineHeight: getLineHeight(fontSize, typography.lineHeights.title),
  letterSpacing: typography.letterSpacings.title,
});

const bodyVariant = (
  fontFamily: string,
  fontSize: number,
  lineHeight = typography.lineHeights.normal,
) => ({
  fontFamily,
  fontSize,
  lineHeight: getLineHeight(fontSize, lineHeight),
});

export const textVariants = {
  display: {
    ...titleVariant(typography.sizes.display),
    lineHeight: typography.lineHeights.display,
    letterSpacing: -2.5,
  },
  titleLarge: titleVariant(typography.sizes.titleLarge),
  title: titleVariant(typography.sizes.title),
  h1: titleVariant(typography.sizes.title),
  h2: {
    ...titleVariant(typography.sizes.xxxlarge),
    lineHeight: getLineHeight(typography.sizes.xxxlarge, typography.lineHeights.tight),
  },
  h3: {
    ...titleVariant(typography.sizes.xxlarge),
    lineHeight: getLineHeight(typography.sizes.xxlarge, typography.lineHeights.tight),
    letterSpacing: typography.letterSpacings.normal,
  },
  h4: bodyVariant(
    typography.fonts.primary.semiBold,
    typography.sizes.xlarge,
    typography.lineHeights.tight,
  ),
  h5: bodyVariant(
    typography.fonts.primary.semiBold,
    typography.sizes.medium,
    typography.lineHeights.tight,
  ),
  h6: bodyVariant(
    typography.fonts.primary.medium,
    typography.sizes.medium,
    typography.lineHeights.tight,
  ),
  heading: bodyVariant(
    typography.fonts.primary.semiBold,
    typography.sizes.medium,
    typography.lineHeights.tight,
  ),
  body1: bodyVariant(typography.fonts.primary.regular, typography.sizes.large),
  body2: bodyVariant(typography.fonts.primary.regular, typography.sizes.medium),
  rowTitle: bodyVariant(
    typography.fonts.primary.semiBold,
    typography.sizes.xlarge,
    typography.lineHeights.tight,
  ),
  number: {
    ...bodyVariant(
      typography.fonts.primary.semiBold,
      typography.sizes.xxxlarge,
      typography.lineHeights.tight,
    ),
    letterSpacing: typography.letterSpacings.tight,
  },
  button: bodyVariant(typography.fonts.primary.semiBold, typography.sizes.xlarge),
  caption: bodyVariant(typography.fonts.primary.regular, typography.sizes.small),
  footnote: bodyVariant(typography.fonts.primary.regular, typography.sizes.xxsmall),
  handwriting: {
    fontFamily: typography.fonts.handwriting,
    fontSize: typography.sizes.handwriting,
    lineHeight: 25,
  },
  code: {
    fontFamily: typography.fonts.handwriting,
    fontSize: typography.sizes.code,
    lineHeight: 58,
  },
};

export type TextVariantName = keyof typeof textVariants;

export const titleVariantNames: TextVariantName[] = [
  'display',
  'titleLarge',
  'title',
  'h1',
  'h2',
  'h3',
];
