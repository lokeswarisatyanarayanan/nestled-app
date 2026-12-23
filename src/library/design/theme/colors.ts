const palette = {
  paper: '#E9E4D1',
  ink: '#1F2B31',
  oxblood: '#7E1F24',
  label: '#F6F2E4',
  card: '#D3CDB7',
  blush: '#E2BFB2',
  quiet: '#55594F',
  line: '#C9C3AC',
  bone: '#F0EBDA',
  outline: '#6F7267',
  transparent: 'transparent',

  inkLine: '#46525A',
  inkField: '#2B3940',
  quietOnInk: '#C4C0AE',
  blushOnInk: '#EBB3A4',
  blushFill: '#DDB9AB',
  lcdText: '#E8E3CF',
  lcdEmpty: '#A9AB9D',
  lcdRim: '#C9CAC4',
  barEmpty: '#B9B49F',
  disabledInk: '#A8A594',

  reelIdle: '#CBC5AE',
  reelIdleOutline: '#85877A',

  chromeBase: '#D9D3BE',
  chromeShine: '#F6F3E8',
  chromeShade: '#C4C3BA',

  inkShadow: 'rgba(31, 43, 49, 0.32)',
  inkOverlay: 'rgba(31, 43, 49, 0.4)',
  inkPlaceholder: 'rgba(31, 43, 49, 0.68)',
  bonePlaceholder: 'rgba(240, 235, 218, 0.68)',
};

export type SurfaceName = 'paper' | 'ink';

export interface SurfaceColors {
  name: SurfaceName;
  background: string;
  text: string;
  muted: string;
  line: string;
  field: string;
  fieldBorder: string;
  needsYou: string;
  placeholder: string;
  onText: string;
}

export const surfaceColors: Record<SurfaceName, SurfaceColors> = {
  paper: {
    name: 'paper',
    background: palette.paper,
    text: palette.ink,
    muted: palette.quiet,
    line: palette.line,
    field: palette.label,
    fieldBorder: palette.outline,
    needsYou: palette.oxblood,
    placeholder: palette.inkPlaceholder,
    onText: palette.bone,
  },
  ink: {
    name: 'ink',
    background: palette.ink,
    text: palette.bone,
    muted: palette.quietOnInk,
    line: palette.inkLine,
    field: palette.inkField,
    fieldBorder: palette.bone,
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
  keypad: {
    body: palette.oxblood,
    outline: palette.ink,
    display: palette.ink,
    displayRim: palette.lcdRim,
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
  background: {
    primary: palette.paper,
    secondary: palette.card,
    surface: palette.label,
    card: palette.label,
    elevated: palette.bone,
    inverse: palette.ink,
    field: palette.label,
    tabBar: palette.paper,
    sidebar: palette.transparent,
    overlay: palette.inkOverlay,
  },
  text: {
    primary: palette.ink,
    secondary: palette.quiet,
    muted: palette.quiet,
    inverse: palette.bone,
    placeholder: palette.inkPlaceholder,
  },
  border: {
    default: palette.line,
    soft: palette.line,
    field: palette.outline,
    highlight: palette.ink,
    active: palette.ink,
    subtle: palette.line,
  },
  icon: {
    active: palette.ink,
    inactive: palette.quiet,
  },
  button: {
    primary: palette.ink,
    secondary: palette.bone,
    text: palette.bone,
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
  onInverse: {
    text: palette.bone,
    muted: palette.quietOnInk,
    line: palette.inkLine,
    field: palette.inkField,
    needsYou: palette.blushOnInk,
    placeholder: palette.bonePlaceholder,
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
  palette,
};
