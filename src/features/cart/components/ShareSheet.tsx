import React from 'react';
import { View, Pressable, Modal } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import { NestledText } from '@components/Core/NestledText';
import { layout } from '@library/design/theme';

import type { CartMember } from '../domain';
import { useComponentStyles } from './styles';

interface Props {
  visible: boolean;
  members: CartMember[];
  selectedCount: number;
  onClose: () => void;
  onShare: (member: CartMember) => void;
}

export function ShareSheet({ visible, members, selectedCount, onClose, onShare }: Props) {
  const { shareSheet: styles, theme } = useComponentStyles();

  const handleSelectMember = (member: CartMember) => {
    onShare(member);
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={e => e.stopPropagation()}>
          <View style={styles.handle} />

          <View style={styles.header}>
            <NestledText variant="h3" style={styles.title}>
              Share {selectedCount} {selectedCount === 1 ? 'item' : 'items'}
            </NestledText>
          </View>

          <View style={styles.membersGrid}>
            {members.map(member => (
              <Pressable
                key={member.id}
                onPress={() => handleSelectMember(member)}
                style={({ pressed }) => [
                  styles.memberCard,
                  { opacity: pressed ? layout.opacity.pressed : 1 },
                ]}
              >
                <View style={[styles.avatar, { backgroundColor: member.color }]}>
                  <NestledText variant="caption" style={styles.avatarText}>
                    {member.initials}
                  </NestledText>
                </View>
                <NestledText variant="caption" style={styles.memberName} numberOfLines={1}>
                  {member.name}
                </NestledText>
                {member.isAppUser && (
                  <View style={styles.appUserBadge}>
                    <MaterialCommunityIcons
                      name="check-decagram"
                      size={12}
                      color={theme.colors.button.primary}
                    />
                  </View>
                )}
              </Pressable>
            ))}
          </View>

          <Pressable
            onPress={onClose}
            style={({ pressed }) => [
              styles.cancelButton,
              { opacity: pressed ? layout.opacity.pressed : 1 },
            ]}
          >
            <NestledText variant="body2" style={styles.cancelText}>
              Cancel
            </NestledText>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
