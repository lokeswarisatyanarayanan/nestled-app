import { tokens } from './tokens';

const palette = {
  paper: tokens.color.page,
  ink: tokens.color.ink,
  oxblood: tokens.color.oxblood,
  label: tokens.color.field,
  card: tokens.color.card,
  message: tokens.color.message,
  blush: tokens.color.low,
  quiet: tokens.color.quietText,
  line: tokens.color.line,
  softLine: tokens.color.softLine,
  behindSheet: tokens.color.behindSheet,
  grabber: tokens.color.fieldBorder,
  bone: tokens.color.bone,
  outline: tokens.color.fieldBorder,
  maraFace: tokens.color.maraFace,
  devFace: tokens.color.devFace,
  transparent: 'transparent',

  inkLine: tokens.color.dark.line,
  inkField: tokens.color.dark.field,
  inkMessage: tokens.color.dark.message,
  quietOnInk: tokens.color.dark.quietText,
  blushOnInk: tokens.color.dark.oxblood,
  blushFill: tokens.color.tabFill,
  inkFieldBorder: tokens.color.dark.fieldBorder,
  lcdText: tokens.color.bone,
  lcdEmpty: tokens.color.dark.quietText,
  keypadOutline: '#8E8D84',
  barEmpty: tokens.color.softLine,
  disabledInk: '#A8A594',

  reelIdle: '#CBC5AE',
  reelIdleOutline: '#85877A',

  steelStops: ['#DDDCD4', '#B4B3AA', '#CFCEC6', '#A3A299', '#BDBCB3'] as const,

  chromeBase: '#D9D3BE',
  chromeShine: '#F6F3E8',
  chromeShade: '#C4C3BA',

  inkShadow: 'rgba(31, 43, 49, 0.32)',
  inkPressed: 'rgba(31, 43, 49, 0.09)',
  bonePressed: 'rgba(240, 235, 218, 0.09)',
  deckLip: tokens.color.behindSheet,
  pressShade: 'rgba(8, 14, 17, 0.16)',
  glow: tokens.color.card,
  inkOverlay: 'rgba(31, 43, 49, 0.4)',
  inkPlaceholder: 'rgba(31, 43, 49, 0.68)',
  bonePlaceholder: 'rgba(240, 235, 218, 0.68)',
};

export type SurfaceName = 'paper' | 'ink';

export interface SurfaceColors {
  name: SurfaceName;
  background: string;
  backgroundClear: string;
  text: string;
  muted: string;
  line: string;
  field: string;
  message: string;
  messageLine: string;
  softLine: string;
  card: string;
  pressed: string;
  glow: string;
  fieldBorder: string;
  needsYou: string;
  placeholder: string;
  onText: string;
}

export const surfaceColors: Record<SurfaceName, SurfaceColors> = {
  paper: {
    name: 'paper',
    background: palette.paper,
    backgroundClear: `${palette.paper}00`,
    text: palette.ink,
    muted: palette.quiet,
    line: palette.line,
    field: palette.label,
    message: palette.message,
    messageLine: palette.softLine,
    softLine: palette.softLine,
    card: palette.label,
    pressed: palette.inkPressed,
    glow: palette.glow,
    fieldBorder: palette.outline,
    needsYou: palette.oxblood,
    placeholder: palette.inkPlaceholder,
    onText: palette.bone,
  },
  ink: {
    name: 'ink',
    background: palette.ink,
    backgroundClear: `${palette.ink}00`,
    text: palette.bone,
    muted: palette.quietOnInk,
    line: palette.inkLine,
    field: palette.inkField,
    message: palette.inkMessage,
    messageLine: palette.bone,
    softLine: palette.inkLine,
    card: palette.inkField,
    pressed: palette.bonePressed,
    glow: palette.inkLine,
    fieldBorder: palette.inkFieldBorder,
    needsYou: palette.blushOnInk,
    placeholder: palette.bonePlaceholder,
    onText: palette.ink,
  },
};

export const colors = {
  transparent: palette.transparent,
  label: {
    background: palette.label,
    text: palette.ink,
    border: palette.ink,
  },
  light: {
    background: palette.bone,
    text: palette.ink,
  },
  face: {
    blush: { background: palette.maraFace, text: palette.ink },
    ink: { background: palette.devFace, text: palette.bone },
  },
  keypad: {
    wall: palette.oxblood,
    plate: palette.steelStops,
    plateLocations: [0, 0.34, 0.52, 0.78, 1] as const,
    outline: palette.keypadOutline,
    display: palette.ink,
    displayWrong: palette.oxblood,
    displayText: palette.lcdText,
    displayEmpty: palette.lcdEmpty,
    keyText: palette.ink,
  },
  reel: {
    idle: palette.reelIdle,
    idleOutline: palette.reelIdleOutline,
  },
  bar: {
    empty: palette.barEmpty,
  },
  disabledText: palette.disabledInk,
  behindSheet: palette.behindSheet,
  sheetDim: palette.inkOverlay,
  grabber: palette.grabber,
  segment: { track: palette.card, chosen: palette.label },
  deckLip: palette.deckLip,
  pressShade: palette.pressShade,
  switch: { on: palette.ink, off: palette.outline, knob: palette.label },
  message: {
    text: palette.ink,
    mark: palette.ink,
    onMark: palette.bone,
    failedMark: palette.oxblood,
    undoBackground: palette.ink,
    undoText: palette.bone,
  },
  meaning: {
    needsYou: palette.oxblood,
    needsYouSoft: palette.blush,
    onNeedsYou: palette.bone,
    fine: palette.ink,
    onFine: palette.bone,
    fineSoft: palette.card,
    selectedFill: palette.blushFill,
  },
  printer: {
    gradient: ['#F7F6F1', '#B9B8B0', '#7F807B', '#DDDCD5'] as const,
    locations: [0, 0.42, 0.58, 1] as const,
    slot: palette.ink,
    paper: tokens.color.message,
    strongLine: palette.ink,
    line: palette.grabber,
  },
  chrome: {
    base: palette.chromeBase,
    gradient: [
      palette.chromeBase,
      palette.chromeShine,
      palette.chromeShade,
      palette.chromeBase,
    ] as const,
    locations: [0.3, 0.48, 0.54, 0.7] as const,
  },
  shadow: {
    primary: palette.ink,
    soft: palette.inkShadow,
    card: palette.ink,
  },
};
