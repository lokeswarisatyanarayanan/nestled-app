import { tokens } from './tokens';

const { size, space } = tokens;

export const layout = {
  border: {
    thin: 1,
    medium: 1.5,
    thick: 2,
    active: 2.5,
    tabLine: 4,
  },
  screenPadding: space.screenSides,
  gap: {
    together: space.together,
    nextToEachOther: space.nextToEachOther,
    differentParts: space.differentParts,
  },
  headerToContent: space.headerToContent,
  headerToContentWhenRows: space.headerToContentWhenRows,
  notesTabTop: space.notesTabTop,
  titleToSubtitle: space.titleToSubtitle,
  backToTitle: space.backToTitleSideBySide,
  contentBottom: space.contentBottom,
  scrollFade: space.scrollFade,
  betweenButtons: space.betweenButtons,
  betweenChips: space.betweenChips,
  labelToField: space.labelToField,
  fieldToHint: space.fieldToHint,
  boxPadding: space.boxPadding,
  speakingToTape: space.speakingToTape,
  underGreetingTop: 5,
  authorRowToTape: 12,
  redBand: {
    startsFromTopOfTape: tokens.redBand.behindTape.startsFromTopOfTape,
    endsBelowTape: tokens.redBand.behindTape.endsBelowTape,
    welcomeStartsAt: tokens.redBand.welcome.startsAtY,
    designHeight: 844,
  },
  settledBox: tokens.settledBox,
  message: {
    height: size.message,
    seconds: tokens.message.seconds,
    line: tokens.message.lineTopAndBottom,
    sidePadding: tokens.message.sidePadding,
    verticalPadding: space.together,
    gap: tokens.message.gap,
    tickCircle: tokens.message.tickCircle,
    undoHeight: tokens.message.undoHeight,
    undoSidePadding: tokens.message.undoSidePadding,
    gapAbove: tokens.message.gapAbove,
    gapBelowWithButton: tokens.message.gapBelowWithButton,
    gapBelowWithTabs: tokens.message.gapBelowWithTabs,
  },
  screen: {
    headerTop: 5,
    footerTop: space.footerTop,
    footerBottom: 32,
    footerBottomWithTabs: space.footerBottomWithTabs,
  },
  header: {
    back: size.back,
    backIcon: size.backIcon,
    backLine: size.backLine,
    backIconStroke: 2.8,
    homeButton: size.homeTopButtons,
    titleTop: 4,
  },
  tapeWriting: { left: 36, top: 25, width: 280, height: 82 },
  tapeLargestScale: 1.3,
  tape: tokens.tape,
  tabBar: { height: size.tabBar, bottomGap: 18 },
  face: {
    small: 28,
    row: 32,
    header: 34,
  },
  keypad: {
    key: 62,
    frame: 6,
    display: 60,
  },
  deckKey: {
    height: 84,
  },
  newTabBar: {
    height: size.tabBar - 18,
    iconSize: 32,
  },
  levelButton: {
    regular: { width: 82, height: 60 },
    large: { width: 120, height: 64 },
  },
  tick: {
    size: 46,
  },
  hitSlop: {
    small: 8,
  },
  touchTarget: {
    minimum: size.smallestTap,
  },
  control: {
    small: 46,
    medium: size.secondButton,
    large: size.mainButton,
    boxAction: 58,
    field: size.field,
    addField: size.addField,
    addKey: 60,
    stepperKey: 66,
    pill: tokens.radius.headerPill * 2,
    codeCell: 74,
  },
  row: {
    compact: size.homeRow,
    regular: size.row,
    kitchen: 78,
    large: size.shopRow,
  },
  reelStrip: {
    frames: 12,
    frameSize: 132,
  },
  icon: {
    xsmall: 12,
    small: 14,
    medium: 20,
  },
  line: {
    caption: 16,
    subtitle: 24,
  },
  opacity: {
    pressed: 0.7,
    inactive: 0.7,
    side: 0.4,
  },
};

export const animation = {
  settledCoins: {
    from: tokens.motion.settledCoins.from,
    turnDegrees: tokens.motion.settledCoins.turnDegrees,
  },
  scale: {
    pressed: 0.97,
    active: 1.18,
    pop: 1.22,
  },
  duration: {
    press: 100,
    pop: 220,
    turn: 360,
    shake: 300,
    reel: 1000,
    shine: 1300,
    drop: 380,
    coins: tokens.motion.settledCoins.milliseconds,
    page: 260,
  },
  rotation: {
    wiggle: 6,
  },
};
