import React, { useState, useCallback } from 'react';
import { View, ScrollView, Pressable, Linking } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import { NestledText } from '@components/Core/NestledText';
import { AppHeader, GradientBackground } from '@library/design/components';
import type { Family } from '@library/design/components';
import { layout } from '@library/design/theme';

import { CategorySection, MightNeedSection, ShareSheet } from '../components';
import type { CartMember, SuggestedItem } from '../domain';
import { useCart } from '../hook';
import { useStyles } from './styles';

const MOCK_FAMILIES: Family[] = [
  { id: '1', name: "Nila's Family", tag: 'Home' },
  { id: '2', name: 'Roommates', tag: 'Work' },
];

function CartScreen() {
  const { styles, theme } = useStyles();

  const {
    cartItems,
    sections,
    members,
    suggestedItems,
    errorMessage,
    retry,
    totalItems,
    pickedUpCount,
    hasPickedUpItems,
    incrementQuantity,
    decrementQuantity,
    togglePickedUp,
    toggleNotAvailable,
    updateNote,
    addSuggestedItem,
    assignMultipleToMember,
    finishShopping,
  } = useCart();

  const [currentFamily, setCurrentFamily] = useState<Family>(MOCK_FAMILIES[0]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [showShareSheet, setShowShareSheet] = useState(false);

  const handleAddQuantity = useCallback(
    (itemId: string) => {
      incrementQuantity(itemId);
    },
    [incrementQuantity],
  );

  const handleRemoveQuantity = useCallback(
    (itemId: string) => {
      decrementQuantity(itemId);
    },
    [decrementQuantity],
  );

  const handleTogglePickedUp = useCallback(
    (itemId: string) => {
      togglePickedUp(itemId);
    },
    [togglePickedUp],
  );

  const handleMarkNotAvailable = useCallback(
    (itemId: string) => {
      toggleNotAvailable(itemId);
    },
    [toggleNotAvailable],
  );

  const handleUpdateNote = useCallback(
    (itemId: string, note: string) => {
      updateNote(itemId, note || undefined);
    },
    [updateNote],
  );

  const handleFinishShopping = useCallback(() => {
    finishShopping();
  }, [finishShopping]);

  const handleAddSuggested = useCallback(
    (suggested: SuggestedItem) => {
      addSuggestedItem(suggested);
    },
    [addSuggestedItem],
  );

  const handleToggleSelect = useCallback((itemId: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(itemId)) {
        next.delete(itemId);
      } else {
        next.add(itemId);
      }
      return next;
    });
  }, []);

  const handleSelectAll = useCallback(() => {
    const needItems = cartItems.filter(item => item.status === 'need');
    if (selectedIds.size === needItems.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(needItems.map(item => item.id)));
    }
  }, [cartItems, selectedIds.size]);

  const handleToggleSelectionMode = useCallback(() => {
    if (isSelectionMode) {
      setIsSelectionMode(false);
      setSelectedIds(new Set());
    } else {
      setIsSelectionMode(true);
    }
  }, [isSelectionMode]);

  const handleOpenShareSheet = useCallback(() => {
    if (selectedIds.size > 0) {
      setShowShareSheet(true);
    }
  }, [selectedIds.size]);

  const handleShare = useCallback(
    (member: CartMember) => {
      // Assign selected items to member
      assignMultipleToMember(Array.from(selectedIds), member.id);

      // Build WhatsApp message
      const selectedItems = cartItems.filter(item => selectedIds.has(item.id));
      const itemsList = selectedItems
        .map(item => `${item.quantity}x ${item.name}${item.note ? ` (${item.note})` : ''}`)
        .join('\n');

      const message = `Hey ${member.name}! Can you pick these up?\n\n${itemsList}\n\nSent from Nestled`;
      const whatsappUrl = `whatsapp://send?text=${encodeURIComponent(message)}`;

      Linking.openURL(whatsappUrl).catch(() => {
        // Fallback to SMS if WhatsApp not installed
        Linking.openURL(`sms:?body=${encodeURIComponent(message)}`);
      });

      // Clear selection mode
      setShowShareSheet(false);
      setIsSelectionMode(false);
      setSelectedIds(new Set());
    },
    [selectedIds, cartItems, assignMultipleToMember],
  );

  const isEmpty = cartItems.length === 0;
  const hasSuggestions = suggestedItems.length > 0;

  return (
    <GradientBackground>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <AppHeader
          currentFamily={currentFamily}
          families={MOCK_FAMILIES}
          onFamilyChange={setCurrentFamily}
          onProfilePress={() => {}}
          profileInitials="S"
          profileColor="#e86d92"
          style={styles.header}
        />

        {errorMessage ? (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons
              name="cloud-alert-outline"
              size={64}
              color={theme.colors.text.placeholder}
            />
            <NestledText variant="h3" style={styles.emptyTitle}>
              We couldn't load your list
            </NestledText>
            <Pressable
              onPress={retry}
              hitSlop={layout.hitSlop.small}
              accessibilityRole="button"
              accessibilityLabel="Try loading the list again"
            >
              <NestledText variant="body2" style={styles.selectButtonText}>
                Try again
              </NestledText>
            </Pressable>
          </View>
        ) : isEmpty ? (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons
              name="cart-outline"
              size={64}
              color={theme.colors.text.placeholder}
            />
            <NestledText variant="h3" style={styles.emptyTitle}>
              Your cart is empty
            </NestledText>
            <NestledText variant="body2" style={styles.emptySubtitle}>
              Add items from the Home tab to get started
            </NestledText>
          </View>
        ) : (
          <>
            <View style={styles.subtitleRow}>
              <NestledText variant="body2" style={styles.subtitle}>
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </NestledText>
              <View style={styles.subtitleActions}>
                {isSelectionMode && (
                  <Pressable
                    onPress={handleSelectAll}
                    hitSlop={layout.hitSlop.small}
                    style={({ pressed }) => [{ opacity: pressed ? layout.opacity.pressed : 1 }]}
                  >
                    <NestledText variant="caption" style={styles.selectAllText}>
                      {selectedIds.size === cartItems.filter(i => i.status === 'need').length
                        ? 'Deselect all'
                        : 'Select all'}
                    </NestledText>
                  </Pressable>
                )}
                <Pressable
                  onPress={handleToggleSelectionMode}
                  hitSlop={layout.hitSlop.small}
                  style={({ pressed }) => [{ opacity: pressed ? layout.opacity.pressed : 1 }]}
                >
                  <NestledText variant="caption" style={styles.selectButtonText}>
                    {isSelectionMode ? 'Cancel' : 'Select'}
                  </NestledText>
                </Pressable>
              </View>
            </View>

            {sections.map(section => (
              <CategorySection
                key={section.category}
                section={section}
                onAddQuantity={handleAddQuantity}
                onRemoveQuantity={handleRemoveQuantity}
                onTogglePickedUp={handleTogglePickedUp}
                onMarkNotAvailable={handleMarkNotAvailable}
                onUpdateNote={handleUpdateNote}
                isSelectionMode={isSelectionMode}
                selectedIds={selectedIds}
                onToggleSelect={handleToggleSelect}
              />
            ))}
          </>
        )}

        {hasSuggestions && (
          <MightNeedSection items={suggestedItems} onAddItem={handleAddSuggested} />
        )}

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {isSelectionMode && selectedIds.size > 0 ? (
        <View style={styles.finishButtonContainer}>
          <Pressable
            onPress={handleOpenShareSheet}
            style={({ pressed }) => [
              styles.shareFloatingButton,
              { opacity: pressed ? layout.opacity.pressed : 1 },
            ]}
          >
            <MaterialCommunityIcons name="send" size={18} color={theme.colors.palette.white} />
            <NestledText variant="body1" style={styles.shareFloatingButtonText}>
              Share ({selectedIds.size})
            </NestledText>
          </Pressable>
        </View>
      ) : hasPickedUpItems ? (
        <View style={styles.finishButtonContainer}>
          <Pressable
            onPress={handleFinishShopping}
            style={({ pressed }) => [
              styles.finishButton,
              { opacity: pressed ? layout.opacity.pressed : 1 },
            ]}
          >
            <MaterialCommunityIcons
              name="check-circle"
              size={20}
              color={theme.colors.palette.white}
            />
            <NestledText variant="body1" style={styles.finishButtonText}>
              Finish Shopping ({pickedUpCount})
            </NestledText>
          </Pressable>
        </View>
      ) : null}

      <ShareSheet
        visible={showShareSheet}
        members={members}
        selectedCount={selectedIds.size}
        onClose={() => setShowShareSheet(false)}
        onShare={handleShare}
      />
    </GradientBackground>
  );
}

export default CartScreen;
