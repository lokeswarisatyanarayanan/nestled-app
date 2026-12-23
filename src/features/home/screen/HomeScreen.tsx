import React, { useState, useCallback } from 'react';
import { View, FlatList } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import { NestledText } from '@components/Core/NestledText';
import { NestledTextInput } from '@components/Core/NestledTextInput';
import { AppHeader, GradientBackground } from '@library/design/components';
import type { Family } from '@library/design/components';

import { useTheme } from '@/library';

import { useStyles } from './styles';
import { CategorySidebar } from '../components/CategorySideBar';
import { GroceryCard } from '../components/GroceryCard';
import { useHome } from '../hook';

const MOCK_FAMILIES: Family[] = [
  { id: '1', name: "Nila's Family", tag: 'Home' },
  { id: '2', name: 'Roommates', tag: 'Work' },
];

function HomeScreen() {
  const {
    selectedCategory,
    setSelectedCategory,
    searchText,
    setSearchText,
    groceryCategories,
    displayItems,
    isSearching,
    getQuantityInCart,
    addGroceryItemToCart,
    removeGroceryItemFromCart,
  } = useHome();

  const { styles } = useStyles();
  const { colors } = useTheme();

  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);
  const [currentFamily, setCurrentFamily] = useState<Family>(MOCK_FAMILIES[0]);

  const handleCardPress = useCallback((itemId: string) => {
    setExpandedItemId(prev => (prev === itemId ? null : itemId));
  }, []);

  const handleOutsidePress = useCallback(() => {
    setExpandedItemId(null);
  }, []);

  return (
    <GradientBackground>
      <AppHeader
        currentFamily={currentFamily}
        families={MOCK_FAMILIES}
        onFamilyChange={setCurrentFamily}
        onProfilePress={() => {}}
        profileInitials="S"
        profileColor="#e86d92"
        style={styles.header}
      />

      <View style={styles.container}>
        <CategorySidebar
          categories={groceryCategories}
          selectedCategory={isSearching ? '' : selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <View style={styles.main}>
          <View style={styles.searchWrapper}>
            <NestledTextInput
              value={searchText}
              onChangeText={setSearchText}
              placeholder="Search groceries..."
              leftIcon={
                <MaterialCommunityIcons name="magnify" size={20} color={colors.icon.active} />
              }
            />
          </View>

          {isSearching && (
            <NestledText variant="caption" style={styles.searchResultsText}>
              {displayItems.length} results
            </NestledText>
          )}

          <FlatList
            data={displayItems}
            keyExtractor={item => item.id}
            numColumns={2}
            contentContainerStyle={styles.listContent}
            columnWrapperStyle={styles.columnWrapper}
            removeClippedSubviews
            maxToRenderPerBatch={10}
            windowSize={5}
            initialNumToRender={8}
            onScrollBeginDrag={handleOutsidePress}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <GroceryCard
                  item={item}
                  quantity={getQuantityInCart(item.id)}
                  isExpanded={expandedItemId === item.id}
                  onPress={() => handleCardPress(item.id)}
                  onAdd={() => addGroceryItemToCart(item.id)}
                  onRemove={() => removeGroceryItemFromCart(item.id)}
                  highlight={searchText.trim()}
                />
              </View>
            )}
          />
        </View>
      </View>
    </GradientBackground>
  );
}

export default HomeScreen;
