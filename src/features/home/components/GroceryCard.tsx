import React, { useEffect, memo } from 'react';
import { View, Pressable, Text } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import Svg, { Line } from 'react-native-svg';

import { NestledText } from '@components/Core/NestledText';
import { layout, animation } from '@library/design/theme';

import type { GroceryItem } from '../domain';
import { useComponentStyles } from './styles';

const BLURHASH = 'L6PZfSi_.AyE_3t7t7R**0o#DgR4';

interface Props {
  item: GroceryItem;
  quantity: number;
  isExpanded: boolean;
  onPress: () => void;
  onAdd: () => void;
  onRemove: () => void;
  highlight?: string;
}

const EXPANDED_HEIGHT = 44;

export const GroceryCard = memo(function GroceryCard({
  item,
  quantity,
  isExpanded,
  onPress,
  onAdd,
  onRemove,
  highlight,
}: Props) {
  const { card: styles, theme } = useComponentStyles();
  const isInCart = quantity > 0;

  const expandProgress = useSharedValue(0);

  useEffect(() => {
    expandProgress.value = withTiming(isExpanded ? 1 : 0, {
      duration: animation.timing.fast,
    });
  }, [isExpanded, expandProgress]);

  const animatedExpandStyle = useAnimatedStyle(() => ({
    height: interpolate(expandProgress.value, [0, 1], [0, EXPANDED_HEIGHT], Extrapolation.CLAMP),
    opacity: interpolate(expandProgress.value, [0, 0.5, 1], [0, 0.5, 1], Extrapolation.CLAMP),
  }));

  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: interpolate(expandProgress.value, [0, 1], [1, 1.02], Extrapolation.CLAMP) },
    ],
    shadowOpacity: interpolate(expandProgress.value, [0, 1], [0, 0.15], Extrapolation.CLAMP),
  }));

  const renderHighlightedName = () => {
    if (!highlight?.trim()) {
      return (
        <NestledText variant="body2" style={styles.name}>
          {item.name}
        </NestledText>
      );
    }

    const regex = new RegExp(`(${highlight})`, 'i');
    const parts = item.name.split(regex);

    return (
      <Text style={styles.name}>
        {parts.map((part, index) =>
          regex.test(part) ? (
            <Text key={index}>{part}</Text>
          ) : (
            <Text key={index} style={styles.highlightedPart}>
              {part}
            </Text>
          ),
        )}
      </Text>
    );
  };

  const handleCardPress = () => {
    onPress();
    if (!isExpanded && !isInCart) {
      onAdd();
    }
  };

  const handleRemove = () => {
    if (quantity === 1) {
      onPress(); // collapse when reaching 0
    }
    onRemove();
  };

  return (
    <View style={styles.wrapper}>
      <Animated.View style={[styles.cardShadow, animatedCardStyle]}>
        <Pressable
          onPress={handleCardPress}
          style={({ pressed }) => [
            styles.container,
            pressed && { transform: [{ scale: animation.scale.pressed }] },
          ]}
        >
          <Image
            source={{ uri: item.iconUrl }}
            style={styles.icon}
            placeholder={{ blurhash: BLURHASH }}
            contentFit="contain"
            transition={200}
            cachePolicy="memory-disk"
          />

          {renderHighlightedName()}

          {isInCart && !isExpanded ? (
            <View style={styles.collapsedBadge}>
              <MaterialCommunityIcons
                name="cart"
                size={layout.icon.xsmall}
                color={theme.colors.palette.white}
              />
              <NestledText variant="caption" style={styles.collapsedBadgeText}>
                {quantity}
              </NestledText>
            </View>
          ) : !isInCart ? (
            <View style={styles.addButton}>
              <MaterialCommunityIcons
                name="plus"
                size={layout.icon.medium}
                color={theme.colors.icon.active}
              />
            </View>
          ) : null}
        </Pressable>
      </Animated.View>

      <Animated.View style={[styles.expandedControls, animatedExpandStyle]}>
        <View style={styles.quantityRow}>
          <Pressable
            onPress={handleRemove}
            hitSlop={layout.hitSlop.small}
            style={({ pressed }) => [
              styles.quantityButton,
              { opacity: pressed ? layout.opacity.pressed : 1 },
            ]}
          >
            <MaterialCommunityIcons
              name="minus"
              size={layout.icon.small}
              color={theme.colors.button.primary}
            />
          </Pressable>

          <View style={styles.quantityBadge}>
            <MaterialCommunityIcons
              name="cart"
              size={layout.icon.xsmall}
              color={theme.colors.palette.white}
              style={styles.cartIcon}
            />
            <NestledText variant="caption" style={styles.quantityText}>
              {quantity}
            </NestledText>
          </View>

          <Pressable
            onPress={onAdd}
            hitSlop={layout.hitSlop.small}
            style={({ pressed }) => [
              styles.quantityButton,
              { opacity: pressed ? layout.opacity.pressed : 1 },
            ]}
          >
            <MaterialCommunityIcons
              name="plus"
              size={layout.icon.small}
              color={theme.colors.button.primary}
            />
          </Pressable>
        </View>
      </Animated.View>

      <NestledText variant="caption" style={styles.fact}>
        {item.funFact}
      </NestledText>

      <Svg height="1" width="75%" style={styles.dottedLine}>
        <Line
          x1="0"
          y1="0"
          x2="100%"
          y2="0"
          stroke={theme.colors.border.highlight}
          strokeWidth={layout.border.thick}
          strokeDasharray="4,3"
        />
      </Svg>
    </View>
  );
});
