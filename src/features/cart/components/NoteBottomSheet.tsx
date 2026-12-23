import React, { useState, useEffect } from 'react';
import {
  View,
  Modal,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';

import { NestledText } from '@components/Core/NestledText';

import type { CartItem } from '../domain';
import { useComponentStyles } from './styles';

interface Props {
  item: CartItem | null;
  visible: boolean;
  onClose: () => void;
  onSave: (note: string) => void;
}

export function NoteBottomSheet({ item, visible, onClose, onSave }: Props) {
  const { noteSheet: styles, theme } = useComponentStyles();
  const [noteText, setNoteText] = useState('');

  useEffect(() => {
    if (item) {
      setNoteText(item.note || '');
    }
  }, [item]);

  const handleSave = () => {
    onSave(noteText);
    onClose();
  };

  if (!item) return null;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <Pressable style={styles.sheet} onPress={e => e.stopPropagation()}>
            <View style={styles.handle} />

            <View style={styles.header}>
              <Image source={{ uri: item.iconUrl }} style={styles.itemIcon} />
              <View style={styles.itemInfo}>
                <NestledText variant="body1" style={styles.itemName}>
                  {item.name}
                </NestledText>
                <NestledText variant="caption" style={styles.itemMeta}>
                  {item.addedBy ? `Added by ${item.addedBy.name} · ` : ''}Qty: {item.quantity}
                </NestledText>
              </View>
            </View>

            <View style={styles.inputSection}>
              <NestledText variant="caption" style={styles.label}>
                Note
              </NestledText>
              <TextInput
                style={styles.input}
                value={noteText}
                onChangeText={setNoteText}
                placeholder="e.g. Get ripe ones, organic preferred..."
                placeholderTextColor={theme.colors.text.muted}
                multiline
                autoFocus
              />
            </View>

            <View style={styles.actions}>
              <Pressable
                style={({ pressed }) => [styles.cancelButton, { opacity: pressed ? 0.7 : 1 }]}
                onPress={onClose}
              >
                <NestledText variant="body2" style={styles.cancelText}>
                  Cancel
                </NestledText>
              </Pressable>
              <Pressable
                style={({ pressed }) => [styles.saveButton, { opacity: pressed ? 0.7 : 1 }]}
                onPress={handleSave}
              >
                <NestledText variant="body2" style={styles.saveText}>
                  Save
                </NestledText>
              </Pressable>
            </View>
          </Pressable>
        </KeyboardAvoidingView>
      </Pressable>
    </Modal>
  );
}
