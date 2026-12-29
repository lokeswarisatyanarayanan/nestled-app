import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Polygon } from 'react-native-svg';

import { colors } from '../../theme/colors';
import { animation, layout } from '../../theme/constants';
import { shadows } from '../../theme/shadows';

const PRINTER = layout.receiptPrinter;
const PAPER_BODY_HEIGHT = PRINTER.paperHeight - PRINTER.toothHeight;
const TOOTH_WIDTH = PRINTER.paperWidth / PRINTER.teeth;

function tornEdgePoints(): string {
  const points = [`0,0`, `${PRINTER.paperWidth},0`];
  for (let tooth = PRINTER.teeth; tooth > 0; tooth -= 1) {
    points.push(`${(tooth - 0.5) * TOOTH_WIDTH},${PRINTER.toothHeight}`);
    points.push(`${(tooth - 1) * TOOTH_WIDTH},0`);
  }
  return points.join(' ');
}

const TORN_EDGE = tornEdgePoints();
const LINES = Array.from({ length: PRINTER.lines }, (_, index) => index);

export function ReceiptPrinter() {
  const reducedMotion = useReducedMotion();
  const hidden = useSharedValue(reducedMotion ? 0 : 1);

  useEffect(() => {
    hidden.value = withTiming(0, {
      duration: reducedMotion ? 0 : animation.duration.receiptPrint,
      easing: Easing.steps(PRINTER.printSteps),
    });
  }, [hidden, reducedMotion]);

  const paperStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -PRINTER.paperHeight * hidden.value }],
  }));

  return (
    <View style={styles.printer} accessibilityElementsHidden importantForAccessibility="no">
      <LinearGradient
        colors={colors.printer.gradient}
        locations={colors.printer.locations}
        style={styles.bar}
      >
        <View style={styles.slot} />
      </LinearGradient>
      <View style={styles.window}>
        <Animated.View style={paperStyle}>
          <View style={styles.paper}>
            <View style={styles.title} />
            <View style={styles.lines}>
              {LINES.map(line => (
                <View key={line} style={styles.line}>
                  <View style={styles.lineName} />
                  <View style={styles.linePrice} />
                </View>
              ))}
            </View>
            <View style={styles.total}>
              <View style={[styles.strong, { width: PRINTER.totalNameWidth }]} />
              <View style={[styles.strong, { width: PRINTER.totalPriceWidth }]} />
            </View>
          </View>
          <Svg width={PRINTER.paperWidth} height={PRINTER.toothHeight}>
            <Polygon points={TORN_EDGE} fill={colors.printer.paper} />
          </Svg>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  printer: {
    alignItems: 'center',
  },
  bar: {
    zIndex: 1,
    width: PRINTER.barWidth,
    height: PRINTER.barHeight,
    borderRadius: PRINTER.barRadius,
    ...shadows.medium,
  },
  slot: {
    position: 'absolute',
    left: PRINTER.slotSide,
    right: PRINTER.slotSide,
    top: PRINTER.slotTop,
    height: PRINTER.slotHeight,
    borderRadius: PRINTER.slotHeight / 2,
    backgroundColor: colors.printer.slot,
  },
  window: {
    marginTop: -PRINTER.paperUnderBar,
    width: PRINTER.paperWidth,
    height: PRINTER.paperHeight + PRINTER.paperUnderBar - PRINTER.slotHeight + 1,
    overflow: 'hidden',
  },
  paper: {
    height: PAPER_BODY_HEIGHT,
    paddingTop: PRINTER.paperTop,
    paddingHorizontal: PRINTER.paperSide,
    backgroundColor: colors.printer.paper,
  },
  title: {
    alignSelf: 'center',
    width: PRINTER.titleWidth,
    height: PRINTER.strongLineHeight,
    borderRadius: PRINTER.strongLineRadius,
    backgroundColor: colors.printer.strongLine,
    marginBottom: PRINTER.titleToLines,
  },
  lines: {
    gap: PRINTER.lineGap,
  },
  line: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  lineName: {
    width: PRINTER.lineNameWidth,
    height: PRINTER.lineHeight,
    backgroundColor: colors.printer.line,
  },
  linePrice: {
    width: PRINTER.linePriceWidth,
    height: PRINTER.lineHeight,
    backgroundColor: colors.printer.line,
  },
  total: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: PRINTER.lineGap + PRINTER.linesToTotal,
  },
  strong: {
    height: PRINTER.strongLineHeight,
    borderRadius: PRINTER.strongLineRadius,
    backgroundColor: colors.printer.strongLine,
  },
});
