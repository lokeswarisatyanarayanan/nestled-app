import React, { useState, useCallback } from 'react';
import { View, ScrollView, Pressable } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import { NestledText } from '@components/Core/NestledText';
import { NestledTextInput } from '@components/Core/NestledTextInput';
import { AppHeader, GradientBackground } from '@library/design/components';
import type { Family } from '@library/design/components';
import { useTheme } from '@/library';

import { RoomCard, RoomSection, ItemActionSheet, InventoryItemRow } from '../components';
import type { InventoryItem, RoomType } from '../domain';
import { useInventory } from '../hook';
import { useStyles } from './styles';

const MOCK_FAMILIES: Family[] = [
  { id: '1', name: "Nila's Family", tag: 'Home' },
  { id: '2', name: 'Roommates', tag: 'Work' },
];

function InventoryScreen() {
  const { styles } = useStyles();
  const { colors } = useTheme();
  const {
    rooms,
    searchText,
    selectedRoom,
    searchResults,
    roomItems,
    setSearchText,
    setSelectedRoom,
    cycleItemState,
    updateItemRoom,
    updateItemRhythm,
    hideItem,
    getRoomItemCount,
    getRoomStateCounts,
  } = useInventory();

  const [currentFamily, setCurrentFamily] = useState<Family>(MOCK_FAMILIES[0]);
  const [actionSheetItem, setActionSheetItem] = useState<InventoryItem | null>(null);

  const handleTapItem = useCallback(
    (itemId: string) => {
      cycleItemState(itemId);
    },
    [cycleItemState],
  );

  const handleLongPressItem = useCallback((item: InventoryItem) => {
    setActionSheetItem(item);
  }, []);

  const handleCloseActionSheet = useCallback(() => {
    setActionSheetItem(null);
  }, []);

  const handleSelectRoom = useCallback(
    (roomId: RoomType) => {
      setSelectedRoom(roomId);
    },
    [setSelectedRoom],
  );

  const handleBackToRooms = useCallback(() => {
    setSelectedRoom(null);
  }, [setSelectedRoom]);

  const selectedRoomData = rooms.find(r => r.id === selectedRoom);
  const isSearching = searchText.trim().length > 0;

  return (
    <GradientBackground>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <AppHeader
          currentFamily={currentFamily}
          families={MOCK_FAMILIES}
          onFamilyChange={setCurrentFamily}
          onProfilePress={() => {}}
          profileInitials="S"
          profileColor="#e86d92"
          style={styles.header}
        />

        <View style={styles.searchWrapper}>
          <NestledTextInput
            value={searchText}
            onChangeText={setSearchText}
            placeholder="Search inventory..."
            leftIcon={
              <MaterialCommunityIcons name="magnify" size={20} color={colors.text.placeholder} />
            }
            rightIcon={
              searchText.length > 0 ? (
                <Pressable onPress={() => setSearchText('')}>
                  <MaterialCommunityIcons
                    name="close-circle"
                    size={18}
                    color={colors.text.placeholder}
                  />
                </Pressable>
              ) : undefined
            }
          />
        </View>

        {isSearching ? (
          <>
            {searchResults.length > 0 && (
              <NestledText variant="caption" style={styles.searchResultsText}>
                {searchResults.length} {searchResults.length === 1 ? 'result' : 'results'}
              </NestledText>
            )}
            {searchResults.length === 0 ? (
              <View style={styles.emptyState}>
                <MaterialCommunityIcons name="magnify" size={40} color={colors.text.placeholder} />
                <NestledText variant="body2" style={styles.emptyText}>
                  No items match "{searchText}"
                </NestledText>
              </View>
            ) : (
              <View style={styles.resultsContainer}>
                {searchResults.map((item, index) => (
                  <InventoryItemRow
                    key={item.id}
                    item={item}
                    onTap={() => handleTapItem(item.id)}
                    onLongPress={() => handleLongPressItem(item)}
                    isLast={index === searchResults.length - 1}
                    showRoom
                  />
                ))}
              </View>
            )}
          </>
        ) : selectedRoom && selectedRoomData ? (
          <RoomSection
            room={selectedRoomData}
            items={roomItems}
            onBack={handleBackToRooms}
            onTapItem={handleTapItem}
            onLongPressItem={handleLongPressItem}
          />
        ) : (
          <View style={styles.roomsGrid}>
            {rooms.map(room => (
              <RoomCard
                key={room.id}
                room={room}
                itemCount={getRoomItemCount(room.id)}
                stateCounts={getRoomStateCounts(room.id)}
                onPress={handleSelectRoom}
              />
            ))}
          </View>
        )}

        <View style={styles.bottomSpacer} />
      </ScrollView>

      <ItemActionSheet
        visible={!!actionSheetItem}
        item={actionSheetItem}
        onClose={handleCloseActionSheet}
        onMoveToRoom={updateItemRoom}
        onSetRhythm={updateItemRhythm}
        onHide={hideItem}
      />
    </GradientBackground>
  );
}

export default InventoryScreen;
