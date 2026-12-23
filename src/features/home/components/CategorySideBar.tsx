import React from 'react';
import { View, Pressable, ScrollView } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import { NestledText } from '@components/Core/NestledText';
import { layout } from '@library/design/theme';

import type { GroceryCategory } from '../domain';
import { useComponentStyles } from './styles';

type MCIIconName = keyof typeof MaterialCommunityIcons.glyphMap;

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
  const { sidebar: styles, theme } = useComponentStyles();

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {categories.map(({ id, slug, icon, name }) => {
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
                <MaterialCommunityIcons
                  name={icon as MCIIconName}
                  size={layout.icon.medium}
                  color={isSelected ? theme.colors.icon.active : theme.colors.icon.inactive}
                />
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
