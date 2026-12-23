export function getLineHeight(fontSize: number, multiplier: number): number {
  return Math.round(fontSize * multiplier);
}

import { tokens } from './tokens';

const { type } = tokens;

export const typography = {
  fonts: {
    appSpeaking: 'Caprasimo_400Regular',
    peopleSpeaking: 'Kalam_700Bold',
    primary: {
      regular: 'DMSans_400Regular',
      medium: 'DMSans_500Medium',
      semiBold: 'DMSans_600SemiBold',
      bold: 'DMSans_700Bold',
    },
  },
  lineHeights: {
    title: 1.08,
    tight: 1.2,
    row: 1.22,
    snug: 1.32,
    normal: 1.38,
  },
  letterSpacings: {
    title: -0.7,
    normal: 0,
  },
  naturalLineHeights: {
    Caprasimo_400Regular: 1.147,
    Kalam_700Bold: 1.594,
  } as Record<string, number>,
  rupeeSign: '₹',
  rupeeSignScale: 0.8,
  smallestAppSpeaking: 24,
  maxFontSizeMultiplier: {
    text: 2,
    control: 1.5,
    title: 1.3,
    fixed: 1,
  },
};

const { regular, medium, semiBold, bold } = typography.fonts.primary;
const { tight, row, snug } = typography.lineHeights;
const { caprasimo, kalam } = type;

const appSpeaking = (fontSize: number, lineHeight?: number) => ({
  fontFamily: typography.fonts.appSpeaking,
  fontSize,
  lineHeight: lineHeight ?? getLineHeight(fontSize, typography.lineHeights.title),
  letterSpacing: typography.letterSpacings.title,
});

const peopleSpeaking = ([fontSize, lineHeight]: readonly [number, number]) => ({
  fontFamily: typography.fonts.peopleSpeaking,
  fontSize,
  lineHeight,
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
  wordmark: { ...appSpeaking(caprasimo.welcomeName, 88), letterSpacing: -3 },
  titleTab: appSpeaking(caprasimo.tabTitle),
  titleMonth: appSpeaking(caprasimo.monthName),
  title: appSpeaking(caprasimo.innerTitle[0], caprasimo.innerTitle[1]),
  titleShop: appSpeaking(caprasimo.shopCount[0], caprasimo.shopCount[1]),
  titleShopDone: appSpeaking(caprasimo.shopDone[0], caprasimo.shopDone[1]),
  titleTour: appSpeaking(caprasimo.tourTitle),
  greeting: appSpeaking(caprasimo.greeting[0], caprasimo.greeting[1]),
  greetingLong: appSpeaking(caprasimo.greetingLong[0], caprasimo.greetingLong[1]),
  underGreeting: {
    ...bodyVariant(semiBold, type.underGreeting[0]),
    lineHeight: type.underGreeting[1],
  },
  amountLarge: appSpeaking(caprasimo.amount.upTo6Letters),
  amountMedium: appSpeaking(caprasimo.amount.upTo8Letters),
  amountSmall: appSpeaking(caprasimo.amount.longer),
  heroLine: appSpeaking(caprasimo.heroLine),
  loaderMessage: appSpeaking(caprasimo.finding),
  heading: appSpeaking(caprasimo.section),
  boxTitle: appSpeaking(caprasimo.boxTitle),
  choiceTitle: appSpeaking(caprasimo.choiceTitle),
  buttonMain: appSpeaking(caprasimo.mainButton),
  codeStrip: { ...appSpeaking(caprasimo.houseCode), letterSpacing: 4 },
  tagline: bodyVariant(semiBold, 24, 1.25),
  subheading: bodyVariant(semiBold, 18, tight),
  statNumber: { ...bodyVariant(bold, 46, 1.12), letterSpacing: -1.2 },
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
  button: bodyVariant(bold, type.secondButton, 1.25),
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
  tapeNote: peopleSpeaking(kalam.noteShort),
  tapeNoteLong: peopleSpeaking(kalam.noteLong),
  tapeNoteWriting: peopleSpeaking(kalam.noteWriting),
  code: { ...bodyVariant(bold, type.codeBox), lineHeight: 44 },
};

export type TextVariantName = keyof typeof textVariants;

export const titleVariantNames: TextVariantName[] = [
  'wordmark',
  'titleTab',
  'titleMonth',
  'titleShop',
  'titleShopDone',
  'titleTour',
  'title',
  'greeting',
  'greetingLong',
  'heading',
];

export function speaksAsTheApp(variant: TextVariantName): boolean {
  return textVariants[variant].fontFamily === typography.fonts.appSpeaking;
}

export function headroomFor(fontFamily: string, fontSize: number, lineHeight: number): number {
  const naturalLineHeight = typography.naturalLineHeights[fontFamily];
  if (!naturalLineHeight) return 0;
  return Math.max(0, Math.ceil(fontSize * naturalLineHeight - lineHeight));
}

export function amountVariantFor(amount: string): TextVariantName {
  if (amount.length <= 6) return 'amountLarge';
  if (amount.length <= 8) return 'amountMedium';
  return 'amountSmall';
}

export function greetingVariantFor(line: string): TextVariantName {
  return line.length > 15 ? 'greetingLong' : 'greeting';
}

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
  tapeNote: fixed,
  tapeNoteLong: fixed,
  tapeNoteWriting: fixed,
  titleTab: titleScale,
  titleShop: titleScale,
  titleShopDone: titleScale,
  titleMonth: titleScale,
  titleTour: titleScale,
  greeting: titleScale,
  greetingLong: titleScale,
  underGreeting: control,
  amountLarge: titleScale,
  amountMedium: titleScale,
  amountSmall: titleScale,
  heroLine: titleScale,
  heading: titleScale,
  choiceTitle: titleScale,
  buttonMain: titleScale,
  title: titleScale,
  tagline: titleScale,
  loaderMessage: titleScale,
  boxTitle: titleScale,
  statNumber: titleScale,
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
