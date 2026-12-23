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

export const colors = {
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
