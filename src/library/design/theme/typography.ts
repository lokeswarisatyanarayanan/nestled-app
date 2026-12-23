export function getLineHeight(fontSize: number, multiplier: number): number {
  return Math.round(fontSize * multiplier);
}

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
    control: 1.5,
    title: 1.3,
    fixed: 1,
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

  wordmark: {
    fontFamily: typography.fonts.title,
    fontSize: 84,
    lineHeight: 78,
    letterSpacing: -2.5,
  },
  tagline: { ...titleVariant(25), lineHeight: 30, letterSpacing: 0 },
  titleMedium: { ...titleVariant(44), letterSpacing: -0.9 },
  loaderMessage: { ...titleVariant(30), lineHeight: 33, letterSpacing: 0 },
  boxTitle: { ...titleVariant(24), lineHeight: 27, letterSpacing: 0 },
  stamp: { ...titleVariant(30), lineHeight: 30, letterSpacing: 0 },
  body: bodyVariant(typography.fonts.primary.regular, 17),
  bodyStrong: bodyVariant(typography.fonts.primary.semiBold, 17),
  note: bodyVariant(typography.fonts.primary.regular, 16),
  noteStrong: bodyVariant(typography.fonts.primary.semiBold, 16),
  label: bodyVariant(typography.fonts.primary.semiBold, 16, 1.3),
  rowTitleCompact: bodyVariant(typography.fonts.primary.semiBold, 18, 1.22),
  rowTitleRegular: bodyVariant(typography.fonts.primary.semiBold, 20, 1.22),
  rowTitleLarge: bodyVariant(typography.fonts.primary.semiBold, 24, 1.22),
  rowValue: bodyVariant(typography.fonts.primary.semiBold, 18, 1.22),
  field: bodyVariant(typography.fonts.primary.medium, 18, 1.3),
  buttonMedium: bodyVariant(typography.fonts.primary.semiBold, 17, 1.25),
  buttonSmall: bodyVariant(typography.fonts.primary.semiBold, 16, 1.25),
  chip: bodyVariant(typography.fonts.primary.medium, 16, 1.25),
  statNumber: { ...bodyVariant(typography.fonts.primary.semiBold, 30, 1.1), letterSpacing: -0.5 },
  boxNumber: { ...bodyVariant(typography.fonts.primary.semiBold, 34, 1.2), letterSpacing: -0.6 },
  keypadDisplay: { ...bodyVariant(typography.fonts.primary.medium, 30, 1.2), letterSpacing: 1 },
  keypadHint: { ...bodyVariant(typography.fonts.primary.medium, 19, 1.2), letterSpacing: 1 },
  keypadKey: bodyVariant(typography.fonts.primary.semiBold, 24, 1.2),
  tab: bodyVariant(typography.fonts.primary.medium, 14, 1.2),
  tabSelected: bodyVariant(typography.fonts.primary.bold, 14, 1.2),
  face: bodyVariant(typography.fonts.primary.semiBold, 14, 1.2),
  badge: bodyVariant(typography.fonts.primary.bold, 12, 1.5),
  toast: bodyVariant(typography.fonts.primary.medium, 17),
  toastAction: bodyVariant(typography.fonts.primary.bold, 17),
  codeStrip: {
    fontFamily: typography.fonts.handwriting,
    fontSize: 92,
    lineHeight: 96,
    letterSpacing: 6,
  },
};

export type TextVariantName = keyof typeof textVariants;

export const titleVariantNames: TextVariantName[] = [
  'display',
  'wordmark',
  'titleLarge',
  'titleMedium',
  'title',
  'heading',
  'h1',
  'h2',
  'h3',
];

const { fixed, control, title: titleScale } = typography.maxFontSizeMultiplier;

export const variantMaxFontSizeMultiplier: Partial<Record<TextVariantName, number>> = {
  display: fixed,
  wordmark: fixed,
  codeStrip: fixed,
  code: fixed,
  face: fixed,
  badge: fixed,
  keypadKey: fixed,
  keypadDisplay: fixed,
  keypadHint: fixed,
  titleLarge: titleScale,
  titleMedium: titleScale,
  title: titleScale,
  tagline: titleScale,
  loaderMessage: titleScale,
  boxTitle: titleScale,
  stamp: fixed,
  statNumber: titleScale,
  boxNumber: titleScale,
  tab: titleScale,
  tabSelected: titleScale,
  rowTitleLarge: control,
  button: control,
  buttonMedium: control,
  buttonSmall: control,
  chip: control,
  field: control,
  toast: control,
  toastAction: control,
  h1: titleScale,
  h2: titleScale,
  h3: titleScale,
};
