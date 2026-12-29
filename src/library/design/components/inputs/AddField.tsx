import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { PlusIcon } from '../../icons/PlusIcon';
import { useSurface } from '../../surface/useSurface';
import { colors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { Touchable } from '../actions/Touchable';
import { NestledText } from '../foundation/NestledText';

const KEY_IMAGE = require('@assets/objects/key.png');

const PLUS_SIZE = 20;

export interface AddFieldProps {
  label: string;
  onPress: () => void;
}

export function AddField({ label, onPress }: AddFieldProps) {
  const surface = useSurface();

  return (
    <Touchable
      feel="button"
      buzz="light"
      sound="chrome"
      style={[styles.field, { backgroundColor: surface.field, borderColor: surface.fieldBorder }]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint="Opens the page for adding"
    >
      <NestledText variant="field" color={surface.muted} numberOfLines={1} style={styles.label}>
        {label}
      </NestledText>
      <View style={styles.key}>
        <Image source={KEY_IMAGE} style={styles.keyImage} />
        <PlusIcon color={colors.keypad.keyText} size={PLUS_SIZE} />
      </View>
    </Touchable>
  );
}

const styles = StyleSheet.create({
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: layout.control.addField,
    borderWidth: layout.border.thin,
    borderRadius: radius.field,
    paddingLeft: spacing.large + spacing.xsmall,
    paddingRight: spacing.small - 1,
    overflow: 'hidden',
  },
  label: {
    flex: 1,
  },
  key: {
    width: layout.control.addKey,
    height: layout.control.addKey,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: layout.control.addKey,
    height: layout.control.addKey,
  },
});
