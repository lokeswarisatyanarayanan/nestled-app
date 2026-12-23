import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { View, FlatList } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import { NestledText } from '@components/Core/NestledText';
import { NestledTextInput } from '@components/Core/NestledTextInput';
import { AppHeader, GradientBackground } from '@library/design/components';
import type { Family } from '@library/design/components';

import { useTheme } from '@/library';
import { useAppStore } from '@src/state';

import { CategorySidebar } from '../components/CategorySideBar';
import { GroceryCard } from '../components/GroceryCard';
import { useHome } from '../hook';
import { useStyles } from './styles';

const MOCK_FAMILIES: Family[] = [
  { id: '1', name: "Nila's Family", tag: 'Home' },
  { id: '2', name: 'Roommates', tag: 'Work' },
];

// TODO: Get from auth context
const CURRENT_USER_ID = 'user-1';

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

  // Use cart items from cart slice
  const cartItems = useAppStore(state => state.cart.cartItems);
  const addToCartAction = useAppStore(state => state.cart.addToCart);
  const incrementQuantity = useAppStore(state => state.cart.incrementQuantity);
  const decrementQuantity = useAppStore(state => state.cart.decrementQuantity);
  const fetchCartItems = useAppStore(state => state.cart.fetchCartItems);

  // Fetch cart items on mount to sync with Firestore
  useEffect(() => {
    fetchCartItems();
  }, [fetchCartItems]);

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
    async (groceryItemId: string) => {
      const existingCartItemId = cartItemIdMap[groceryItemId];
      if (existingCartItemId) {
        // Item already in cart, increment quantity
        await incrementQuantity(existingCartItemId);
      } else {
        // Add new item to cart
        const groceryItem = groceryItems.find(item => item.id === groceryItemId);
        if (groceryItem) {
          await addToCartAction({
            groceryItemId: groceryItem.id,
            name: groceryItem.name,
            iconUrl: groceryItem.iconUrl ?? '',
            category: groceryItem.category,
            addedById: CURRENT_USER_ID,
            quantity: 1,
          });
        }
      }
    },
    [cartItemIdMap, groceryItems, addToCartAction, incrementQuantity],
  );

  const handleRemoveFromCart = useCallback(
    async (groceryItemId: string) => {
      const cartItemId = cartItemIdMap[groceryItemId];
      if (cartItemId) {
        await decrementQuantity(cartItemId);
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
