import { tokens } from './tokens';

const { type } = tokens;

export const typography = {
  fonts: {
    title: 'YoungSerif_400Regular',
    note: 'Kalam_700Bold',
    primary: {
      regular: 'DMSans_400Regular',
      medium: 'DMSans_500Medium',
      semiBold: 'DMSans_600SemiBold',
      bold: 'DMSans_700Bold',
    },
  },
  lineHeights: {
    tight: 1.2,
    row: 1.26,
    snug: 1.3,
    normal: 1.38,
  },
  naturalLineHeights: {
    YoungSerif_400Regular: 1.412,
    Kalam_700Bold: 1.594,
  } as Record<string, number>,
  maxFontSizeMultiplier: {
    text: 2,
    control: 1.5,
    title: 1.3,
    fixed: 1,
  },
};

const WEIGHT_FONTS: Record<number, string> = {
  400: typography.fonts.primary.regular,
  500: typography.fonts.primary.medium,
  600: typography.fonts.primary.semiBold,
  700: typography.fonts.primary.bold,
};

interface TitleSpec {
  size: number;
  line?: number;
  spacing?: number;
}

interface SansSpec {
  weight: number;
  size: number;
  line?: number;
  spacing?: number;
}

function inTitleFont({ size, line, spacing }: TitleSpec) {
  return {
    fontFamily: typography.fonts.title,
    fontSize: size,
    lineHeight: line ?? Math.round(size * typography.lineHeights.tight),
    letterSpacing: spacing ?? 0,
  };
}

function inSans(
  { weight, size, line, spacing }: SansSpec,
  lineHeight = typography.lineHeights.snug,
) {
  return {
    fontFamily: WEIGHT_FONTS[weight],
    fontSize: size,
    lineHeight: line ?? Math.round(size * lineHeight),
    letterSpacing: spacing ?? 0,
  };
}

function inNoteFont(size: number, line: number) {
  return { fontFamily: typography.fonts.note, fontSize: size, lineHeight: line, letterSpacing: 0 };
}

const { tight, row, normal } = typography.lineHeights;
const BASE_SIZE = type.rowValue.size;

export const textVariants = {
  wordmark: inTitleFont(type.welcomeName),
  titleTab: inTitleFont(type.tabTitle),
  title: inTitleFont(type.pageTitle),
  titleTour: inTitleFont(type.tourTitle),
  loaderMessage: inTitleFont(type.loaderMessage),
  titleShop: inSans(type.shopTitle),
  titleSheet: inSans(type.sheetTitle),
  tagline: inSans(type.welcomeLine),
  tourLine: inSans(type.tourLine, 1.35),
  tourSaid: inSans({ ...type.tourLine, weight: 500 }, 1.35),
  subtitle: inSans(type.subtitle),
  amount: inSans({ ...type.amount, spacing: type.amount.spacing }, tight),
  amountLong: inSans({ ...type.amount, size: type.amount.longer }, tight),
  codeStrip: inSans(type.houseCode, tight),
  code: inSans(type.codeBox),
  heading: inSans(type.section),
  category: inSans(type.category),
  boxTitle: inSans(type.boxTitle),
  choiceTitle: inSans(type.boxTitle, 1.25),
  boxText: inSans(type.boxText, normal),
  body: inSans({ weight: 400, size: BASE_SIZE }, normal),
  bodyStrong: inSans({ weight: 600, size: BASE_SIZE }, normal),
  note: inSans(type.help, 1.4),
  noteStrong: inSans({ ...type.help, weight: 600 }, 1.4),
  caption: inSans(type.rowSmall),
  label: inSans(type.label),
  error: inSans(type.error, 1.35),
  rowTitleRegular: inSans(type.row, row),
  rowTitleLarge: inSans(type.shopRow, row),
  rowTitleDone: inSans(type.shopRowDone, row),
  rowValue: inSans(type.rowValue),
  rowAmount: inSans(type.rowAmount),
  sectionWord: inSans(type.sectionWord),
  field: inSans(type.field),
  buttonMain: inSans(type.mainButton),
  button: inSans(type.secondButton),
  headerWord: inSans(type.headerWord),
  cancel: inSans(type.cancel),
  chip: inSans(type.chip),
  levelButton: inSans(type.chip),
  stepperValue: inSans(type.row),
  keypadDisplay: { ...inSans(type.keypadDisplay, tight), letterSpacing: 1 },
  keypadHint: { ...inSans({ weight: 500, size: type.field.size }, tight), letterSpacing: 1 },
  keypadKey: inSans(type.keypadKey, tight),
  tab: inSans({ weight: type.tab.weight, size: type.tab.size }, tight),
  tabSelected: inSans({ weight: type.tab.on, size: type.tab.size }, tight),
  face: inSans({ weight: 600, size: 14 }, tight),
  faceSmall: inSans({ weight: 600, size: 13 }, tight),
  badge: inSans({ weight: 700, size: BASE_SIZE }),
  message: inSans(type.message, 1.25),
  messageAction: inSans(type.undo),
  tapeNote: inNoteFont(type.noteOnTape.size, type.noteOnTape.line),
  tapeNoteLong: inNoteFont(type.noteOnTape.after28Letters[0], type.noteOnTape.after28Letters[1]),
  tapeNoteWriting: inNoteFont(type.noteOnTape.writing[0], type.noteOnTape.writing[1]),
  noteOnHome: inNoteFont(type.noteOnHome.size, type.noteOnHome.line),
};

export type TextVariantName = keyof typeof textVariants;

export const titleVariantNames: TextVariantName[] = [
  'wordmark',
  'titleTab',
  'title',
  'titleTour',
  'titleShop',
  'titleSheet',
  'heading',
];

export function isInTitleFont(variant: TextVariantName): boolean {
  return textVariants[variant].fontFamily === typography.fonts.title;
}

export function isInNoteFont(variant: TextVariantName): boolean {
  return textVariants[variant].fontFamily === typography.fonts.note;
}

export function headroomFor(fontFamily: string, fontSize: number, lineHeight: number): number {
  const naturalLineHeight = typography.naturalLineHeights[fontFamily];
  if (!naturalLineHeight) return 0;
  return Math.max(0, Math.ceil(fontSize * naturalLineHeight - lineHeight));
}

export function amountVariantFor(amount: string): TextVariantName {
  return amount.length <= type.amount.upToLetters ? 'amount' : 'amountLong';
}

export function tapeNoteVariantFor(text: string): TextVariantName {
  return text.length > LONG_NOTE_FROM ? 'tapeNoteLong' : 'tapeNote';
}

export const LONG_NOTE_FROM = 28;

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
  noteOnHome: titleScale,
  titleTab: titleScale,
  title: titleScale,
  titleTour: titleScale,
  titleShop: titleScale,
  titleSheet: titleScale,
  loaderMessage: titleScale,
  amount: titleScale,
  amountLong: titleScale,
  tagline: titleScale,
  tab: titleScale,
  tabSelected: titleScale,
  badge: titleScale,
  rowTitleLarge: titleScale,
  buttonMain: titleScale,
  button: control,
  headerWord: titleScale,
  cancel: titleScale,
  chip: control,
  levelButton: titleScale,
  stepperValue: titleScale,
  field: control,
  message: control,
  messageAction: control,
};
