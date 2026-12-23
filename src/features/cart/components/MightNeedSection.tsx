import React, { useState } from 'react';
import { View, Pressable, ScrollView, Image } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { NestledText } from '@components/Core/NestledText';
import { animation, layout } from '@library/design/theme';

import type { SuggestedItem } from '../domain';
import { useComponentStyles } from './styles';

interface Props {
  items: SuggestedItem[];
  onAddItem: (item: SuggestedItem) => void;
}

export function MightNeedSection({ items, onAddItem }: Props) {
  const { mightNeed: styles, theme } = useComponentStyles();
  const [isExpanded, setIsExpanded] = useState(true);
  const rotation = useSharedValue(0);

  const toggleExpanded = () => {
    setIsExpanded(prev => !prev);
    rotation.value = withTiming(isExpanded ? 180 : 0, { duration: animation.timing.fast });
  };

  const animatedChevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <View style={styles.container}>
      <Pressable onPress={toggleExpanded} style={styles.header}>
        <View style={styles.headerLeft}>
          <MaterialCommunityIcons
            name="lightbulb-outline"
            size={20}
            color={theme.colors.icon.active}
          />
          <NestledText variant="body1" style={styles.title}>
            You might need
          </NestledText>
        </View>
        <Animated.View style={animatedChevronStyle}>
          <MaterialCommunityIcons name="chevron-up" size={24} color={theme.colors.text.muted} />
        </Animated.View>
      </Pressable>

      {isExpanded && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {items.map(item => (
            <Pressable
              key={item.id}
              onPress={() => onAddItem(item)}
              style={({ pressed }) => [
                styles.card,
                pressed && { transform: [{ scale: animation.scale.pressed }] },
              ]}
            >
              <View style={styles.addBadge}>
                <MaterialCommunityIcons
                  name="plus"
                  size={layout.icon.small}
                  color={theme.colors.icon.active}
                />
              </View>
              <Image source={{ uri: item.iconUrl }} style={styles.icon} />
              <NestledText variant="caption" style={styles.itemName} numberOfLines={2}>
                {item.name}
              </NestledText>
              <NestledText variant="caption" style={styles.listName}>
                {item.fromList}
              </NestledText>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
}
