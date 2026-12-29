import React from 'react';
import { StyleSheet, View } from 'react-native';

import type { HouseFace } from '@/features/house';
import { Touchable } from '@/library/design/components/actions/Touchable';
import { Face } from '@/library/design/components/foundation/Face';
import { layout } from '@/library/design/theme/constants';

interface HouseButtonProps {
  faces: HouseFace[];
  onOpenHouse: () => void;
  onLongPress?: () => void;
}

export function HouseButton({ faces, onOpenHouse, onLongPress }: HouseButtonProps) {
  return (
    <Touchable
      style={styles.button}
      onPress={onOpenHouse}
      onLongPress={onLongPress}
      accessibilityRole="button"
      accessibilityLabel="Your house and settings"
    >
      {faces.map(face => (
        <View key={face.key} style={styles.face}>
          <Face initial={face.initial} tone={face.tone} size="header" outlined />
        </View>
      ))}
    </Touchable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: layout.touchTarget.minimum,
    minWidth: layout.touchTarget.minimum,
    justifyContent: 'flex-end',
    paddingLeft: layout.face.headerOverlap,
  },
  face: {
    marginLeft: -layout.face.headerOverlap,
  },
});
