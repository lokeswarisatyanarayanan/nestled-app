import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const layout = {
  screen: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  sidebar: {
    width: 90,
  },
  tabBar: {
    height: 90,
    iconSize: { focused: 26, default: 22 },
    labelWidth: { min: 80, max: 90 },
  },
  grid: {
    columns: 2,
    gap: 20,
  },
  card: {
    getWidth: (sidebarWidth = 90, columns = 2, gap = 20) => {
      const availableWidth = SCREEN_WIDTH - sidebarWidth - gap * (columns + 1);
      return availableWidth / columns;
    },
    heightRatio: 0.9,
    iconSize: 52,
  },
  illustration: {
    sizeRatio: 0.85,
    overlapOffset: 80,
    sideRatio: 0.55,
    heroRatio: 0.7,
    imageRatio: 0.7,
    borderRadiusRatio: 0.15,
    defaultSize: 280,
  },
  border: {
    thin: 1,
    medium: 1.5,
    thick: 2,
  },
  hitSlop: {
    small: 8,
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
  pagination: {
    dot: { size: 8, activeWidth: 24 },
  },
  appBar: {
    height: 56,
    elevation: 4,
  },
  scrollEventThrottle: 16,
};

export const animation = {
  spring: {
    default: {
      damping: 14,
      stiffness: 400,
      mass: 0.5,
    },
    gentle: {
      damping: 20,
      stiffness: 200,
      mass: 1,
    },
  },
  timing: {
    fast: 150,
    normal: 300,
    slow: 500,
  },
  scale: {
    pressed: 0.97,
    active: 1.18,
  },
  rotation: {
    wiggle: 6,
  },
};
