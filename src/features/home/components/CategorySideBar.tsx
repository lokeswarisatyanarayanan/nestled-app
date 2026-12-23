import React from 'react';
import { View, Pressable, ScrollView } from 'react-native';

import { NestledText } from '@components/Core/NestledText';

import type { GroceryCategory } from '../domain';
import { useComponentStyles } from './styles';

interface CategorySidebarProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  categories: GroceryCategory[];
}

export function CategorySidebar({
  selectedCategory,
  onSelectCategory,
  categories,
}: CategorySidebarProps) {
  const { sidebar: styles } = useComponentStyles();

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {categories.map(({ id, slug, emoji, name }) => {
          const isSelected = slug === selectedCategory;

          return (
            <Pressable
              key={id}
              onPress={() => onSelectCategory(slug)}
              style={styles.categoryWrapper}
            >
              <View
                style={[
                  styles.iconCircle,
                  isSelected ? styles.iconCircleSelected : styles.iconCircleUnselected,
                ]}
              >
                <NestledText style={styles.categoryEmoji}>{emoji}</NestledText>
              </View>
              <NestledText
                variant="caption"
                style={isSelected ? styles.categoryTextSelected : styles.categoryTextUnselected}
              >
                {name}
              </NestledText>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
