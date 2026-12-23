import { FlatList, Image, ScrollView, Text, View } from 'react-native';

const finalValue = <Value>(value: Value): Value => value;
const lastValue = <Value>(...values: Value[]): Value => values[values.length - 1];

const layoutAnimation = {
  duration: () => layoutAnimation,
  delay: () => layoutAnimation,
  springify: () => layoutAnimation,
};

export const useSharedValue = <Value>(initialValue: Value) => ({ value: initialValue });
export const useAnimatedStyle = <Style>(createStyle: () => Style): Style => createStyle();
export const useAnimatedScrollHandler = () => () => undefined;
export const useReducedMotion = () => false;
export const withTiming = finalValue;
export const withSpring = finalValue;
export const withRepeat = finalValue;
export const withDelay = <Value>(_delay: number, value: Value): Value => value;
export const withSequence = lastValue;
export const cancelAnimation = () => undefined;
export const interpolate = (value: number) => value;
export const Easing = new Proxy({}, { get: () => () => finalValue });
export const FadeIn = layoutAnimation;
export const FadeOut = layoutAnimation;
export const LinearTransition = layoutAnimation;

export default {
  View,
  Text,
  Image,
  ScrollView,
  FlatList,
  createAnimatedComponent: finalValue,
};
