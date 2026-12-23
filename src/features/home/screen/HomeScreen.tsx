import React, { useState, useCallback, useMemo } from 'react';
import { View, FlatList } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import { NestledText } from '@components/Core/NestledText';
import { NestledTextInput } from '@components/Core/NestledTextInput';
import { AppHeader, GradientBackground } from '@library/design/components';
import type { Family } from '@library/design/components';

import { useCart } from '@/features/cart';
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
    categoryFilteredItems,
    groceryCategories,
    searchResults,
    groceryItems,
  } = useHome();

  const { cartItems, addToCart, incrementQuantity, decrementQuantity } = useCart();

  // Create a map of groceryItemId -> quantity for quick lookup
  const cartQuantityMap = useMemo(() => {
    const map: Record<string, number> = {};
    cartItems.forEach(item => {
      if (item.status === 'need') {
        map[item.groceryItemId] = (map[item.groceryItemId] || 0) + item.quantity;
      }
    });
    return map;
  }, [cartItems]);

  // Create a map of groceryItemId -> cartItemId for decrement
  const cartItemIdMap = useMemo(() => {
    const map: Record<string, string> = {};
    cartItems.forEach(item => {
      if (item.status === 'need') {
        map[item.groceryItemId] = item.id;
      }
    });
    return map;
  }, [cartItems]);

  const handleAddToCart = useCallback(
    (groceryItemId: string) => {
      const existingCartItemId = cartItemIdMap[groceryItemId];
      if (existingCartItemId) {
        // Item already in cart, increment quantity
        incrementQuantity(existingCartItemId);
      } else {
        // Add new item to cart
        const groceryItem = groceryItems.find(item => item.id === groceryItemId);
        if (groceryItem) {
          addToCart({
            groceryItemId: groceryItem.id,
            name: groceryItem.name,
            iconUrl: groceryItem.iconUrl ?? '',
            category: groceryItem.category,
            quantity: 1,
          });
        }
      }
    },
    [cartItemIdMap, groceryItems, addToCart, incrementQuantity],
  );

  const handleRemoveFromCart = useCallback(
    (groceryItemId: string) => {
      const cartItemId = cartItemIdMap[groceryItemId];
      if (cartItemId) {
        decrementQuantity(cartItemId);
      }
    },
    [cartItemIdMap, decrementQuantity],
  );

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

  const isSearching = searchText.trim().length > 0;
  const displayItems = isSearching ? searchResults : categoryFilteredItems;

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
                  quantity={cartQuantityMap[item.id] || 0}
                  isExpanded={expandedItemId === item.id}
                  onPress={() => handleCardPress(item.id)}
                  onAdd={() => handleAddToCart(item.id)}
                  onRemove={() => handleRemoveFromCart(item.id)}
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
