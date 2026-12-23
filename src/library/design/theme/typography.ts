export function getLineHeight(fontSize: number, multiplier: number): number {
  return Math.round(fontSize * multiplier);
}

import { tokens } from './tokens';

const { type } = tokens;

export const typography = {
  fonts: {
    title: 'IMFellDWPica_400Regular',
    primary: {
      regular: 'DMSans_400Regular',
      medium: 'DMSans_500Medium',
      semiBold: 'DMSans_600SemiBold',
      bold: 'DMSans_700Bold',
    },
  },
  lineHeights: {
    title: 1.02,
    tight: 1.2,
    row: 1.22,
    snug: 1.32,
    normal: 1.38,
  },
  letterSpacings: {
    title: -0.8,
    normal: 0,
  },
  titleCountScale: 0.86,
  maxFontSizeMultiplier: {
    text: 2,
    control: 1.5,
    title: 1.3,
    fixed: 1,
  },
};

const { regular, medium, semiBold, bold } = typography.fonts.primary;
const { tight, row, snug } = typography.lineHeights;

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
  wordmark: {
    fontFamily: typography.fonts.title,
    fontSize: 84,
    lineHeight: 78,
    letterSpacing: -2.5,
  },
  titleTab: titleVariant(type.tabTopLine),
  title: { ...titleVariant(type.innerTitle[0]), lineHeight: type.innerTitle[1] },
  titleShop: { ...titleVariant(type.shopTitle[0]), lineHeight: type.shopTitle[1] },
  titleShopDone: { ...titleVariant(type.shopDoneTitle[0]), lineHeight: type.shopDoneTitle[1] },
  titleMedium: { ...titleVariant(44), letterSpacing: -0.9 },
  tagline: bodyVariant(semiBold, 24, 1.25),
  loaderMessage: bodyVariant(bold, 26, tight),
  heading: bodyVariant(bold, 20, tight),
  subheading: bodyVariant(semiBold, 18, tight),
  boxTitle: { ...bodyVariant(bold, type.boxTitle, tight), letterSpacing: -0.3 },
  boxNumber: { ...bodyVariant(bold, type.number[1], 1.12), letterSpacing: -1.6 },
  statNumber: { ...bodyVariant(bold, type.number[0], 1.12), letterSpacing: -1.2 },
  stamp: bodyVariant(bold, 26, tight),
  body: bodyVariant(regular, type.body, snug),
  bodyStrong: bodyVariant(semiBold, type.body, snug),
  note: bodyVariant(regular, type.small, 1.3),
  noteStrong: bodyVariant(semiBold, type.small, 1.3),
  caption: bodyVariant(regular, type.small, 1.3),
  footnote: bodyVariant(regular, type.tab, 1.3),
  label: bodyVariant(bold, type.label, 1.3),
  rowTitleCompact: bodyVariant(semiBold, 21, row),
  rowTitleRegular: bodyVariant(semiBold, type.row, row),
  rowTitleMedium: bodyVariant(semiBold, 24, 1.15),
  rowTitleLarge: bodyVariant(semiBold, type.shopRow, row),
  rowValue: bodyVariant(semiBold, 22, row),
  field: bodyVariant(medium, type.field, 1.3),
  fieldLarge: bodyVariant(medium, type.field, 1.3),
  button: bodyVariant(bold, type.mainButton, 1.25),
  buttonMedium: bodyVariant(bold, type.secondButton, 1.25),
  buttonSmall: bodyVariant(bold, 18, 1.25),
  link: bodyVariant(semiBold, 19, 1.25),
  pill: bodyVariant(bold, 19, 1.25),
  chip: bodyVariant(semiBold, 20, 1.25),
  levelButton: bodyVariant(bold, 21, tight),
  levelButtonLarge: bodyVariant(bold, 23, tight),
  stepperValue: bodyVariant(bold, 23, tight),
  keypadDisplay: { ...bodyVariant(medium, 30, tight), letterSpacing: 1 },
  keypadHint: { ...bodyVariant(medium, 19, tight), letterSpacing: 1 },
  keypadKey: bodyVariant(semiBold, 24, tight),
  tab: bodyVariant(medium, type.tab, tight),
  tabSelected: bodyVariant(bold, type.tab, tight),
  face: bodyVariant(semiBold, 14, tight),
  faceSmall: bodyVariant(semiBold, 13, tight),
  badge: bodyVariant(bold, 17, 1.3),
  message: { ...bodyVariant(bold, type.message[0]), lineHeight: type.message[1] },
  messageAction: bodyVariant(bold, type.messageUndo, 1.25),
  tapeNote: { ...bodyVariant(bold, type.noteShort[0]), lineHeight: type.noteShort[1] },
  tapeNoteLong: { ...bodyVariant(bold, type.noteLong[0]), lineHeight: type.noteLong[1] },
  tapeNoteWriting: {
    ...bodyVariant(bold, type.noteWriting[0]),
    lineHeight: type.noteWriting[1],
  },
  code: { ...bodyVariant(bold, type.codeBox), lineHeight: 44 },
  codeStrip: { ...bodyVariant(bold, type.houseCode, tight), letterSpacing: 6 },
};

export type TextVariantName = keyof typeof textVariants;

export const titleVariantNames: TextVariantName[] = [
  'wordmark',
  'titleTab',
  'titleShop',
  'titleShopDone',
  'titleMedium',
  'title',
  'heading',
];

const { fixed, control, title: titleScale } = typography.maxFontSizeMultiplier;

export const variantMaxFontSizeMultiplier: Partial<Record<TextVariantName, number>> = {
  wordmark: fixed,
  codeStrip: fixed,
  code: fixed,
  face: fixed,
  faceSmall: fixed,
  keypadKey: fixed,
  keypadDisplay: fixed,
  keypadHint: fixed,
  stamp: fixed,
  tapeNote: fixed,
  tapeNoteLong: fixed,
  tapeNoteWriting: fixed,
  titleTab: titleScale,
  titleShop: titleScale,
  titleShopDone: titleScale,
  titleMedium: titleScale,
  title: titleScale,
  tagline: titleScale,
  loaderMessage: titleScale,
  boxTitle: titleScale,
  statNumber: titleScale,
  boxNumber: titleScale,
  tab: titleScale,
  tabSelected: titleScale,
  badge: titleScale,
  rowTitleLarge: titleScale,
  rowTitleMedium: control,
  rowTitleRegular: control,
  button: titleScale,
  buttonMedium: titleScale,
  buttonSmall: control,
  link: control,
  pill: titleScale,
  chip: control,
  levelButton: titleScale,
  levelButtonLarge: titleScale,
  stepperValue: titleScale,
  field: control,
  fieldLarge: titleScale,
  message: control,
  messageAction: control,
};
