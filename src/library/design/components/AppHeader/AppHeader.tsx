import React, { useState, useCallback } from 'react';
import { View, Pressable, Modal } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import { NestledText } from '@components/Core/NestledText';
import { colors, layout } from '@library/design/theme';

import { useHeaderStyles } from './styles';
import type { AppHeaderProps, Family } from './types';

export function AppHeader({
  currentFamily,
  families = [],
  onFamilyChange,
  onProfilePress,
  profileInitials = 'U',
  profileColor = colors.meaning.needsYou,
  style,
}: AppHeaderProps) {
  const { styles, theme } = useHeaderStyles();
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [dropdownTop, setDropdownTop] = useState(0);

  const handleFamilyPress = useCallback(() => {
    if (families.length > 0) {
      setDropdownVisible(true);
    }
  }, [families.length]);

  const handleSelectFamily = useCallback(
    (family: Family) => {
      onFamilyChange?.(family);
      setDropdownVisible(false);
    },
    [onFamilyChange],
  );

  const handleMeasure = useCallback(
    (event: { nativeEvent: { layout: { y: number; height: number } } }) => {
      setDropdownTop(event.nativeEvent.layout.y + event.nativeEvent.layout.height + 8);
    },
    [],
  );

  return (
    <View style={[styles.container, style]} onLayout={handleMeasure}>
      {currentFamily && (
        <Pressable
          onPress={handleFamilyPress}
          style={({ pressed }) => [
            styles.familySelector,
            { opacity: pressed ? layout.opacity.pressed : 1 },
          ]}
        >
          <MaterialCommunityIcons
            name="home-variant"
            size={20}
            color={theme.colors.button.primary}
            style={{ marginTop: 4 }}
          />
          <View style={styles.familyTextContainer}>
            <View style={styles.familyTitleRow}>
              <NestledText variant="body1" style={styles.familyLabel}>
                {currentFamily.tag || 'Home'}
              </NestledText>
              {families.length > 1 && (
                <MaterialCommunityIcons
                  name="chevron-down"
                  size={16}
                  color={theme.colors.text.primary}
                />
              )}
            </View>
            <NestledText variant="caption" style={styles.familyName} numberOfLines={1}>
              {currentFamily.name}
            </NestledText>
          </View>
        </Pressable>
      )}

      <Pressable
        onPress={onProfilePress}
        style={({ pressed }) => [
          styles.profileButton,
          { backgroundColor: profileColor },
          { opacity: pressed ? layout.opacity.pressed : 1 },
        ]}
      >
        <NestledText style={styles.profileInitials}>{profileInitials}</NestledText>
      </Pressable>

      <Modal
        visible={dropdownVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setDropdownVisible(false)}
      >
        <Pressable style={styles.dropdownOverlay} onPress={() => setDropdownVisible(false)}>
          <View style={[styles.dropdown, { top: dropdownTop }]}>
            {families.map(family => {
              const isActive = family.id === currentFamily?.id;
              return (
                <Pressable
                  key={family.id}
                  onPress={() => handleSelectFamily(family)}
                  style={({ pressed }) => [
                    styles.dropdownItem,
                    isActive && styles.dropdownItemActive,
                    { opacity: pressed ? layout.opacity.pressed : 1 },
                  ]}
                >
                  <MaterialCommunityIcons
                    name="home-variant"
                    size={18}
                    color={isActive ? theme.colors.button.primary : theme.colors.text.muted}
                    style={{ marginRight: 8 }}
                  />
                  <View style={styles.dropdownItemContent}>
                    <NestledText
                      variant="body2"
                      style={[styles.dropdownItemTag, isActive && styles.dropdownItemTextActive]}
                    >
                      {family.tag || 'Home'}
                    </NestledText>
                    <NestledText
                      variant="caption"
                      style={styles.dropdownItemFamily}
                      numberOfLines={1}
                    >
                      {family.name}
                    </NestledText>
                  </View>
                  {isActive && (
                    <MaterialCommunityIcons
                      name="check"
                      size={18}
                      color={theme.colors.button.primary}
                    />
                  )}
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}
