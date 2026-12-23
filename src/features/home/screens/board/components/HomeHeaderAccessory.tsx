import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import type { HouseFace } from '@/features/house';
import { Face } from '@/library/design/components/foundation/Face';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { colors } from '@/library/design/theme/colors';
import { layout } from '@/library/design/theme/constants';
import { spacing } from '@/library/design/theme/spacing';

const BELL_IMAGE = require('@assets/objects/bell.png');
const KNOB_IMAGE = require('@assets/objects/knob.png');

const BELL_SIZE = 40;
const KNOB_SIZE = 38;
const BADGE_SIZE = 18;

interface HomeHeaderAccessoryProps {
  faces: HouseFace[];
  newsCount: number;
  onOpenNotifications: () => void;
  onOpenSettings: () => void;
}

export function HomeHeaderAccessory({
  faces,
  newsCount,
  onOpenNotifications,
  onOpenSettings,
}: HomeHeaderAccessoryProps) {
  const names = faces
    .filter(face => face.tone !== 'empty')
    .map(face => face.name)
    .join(' and ');

  return (
    <View style={styles.row}>
      <Pressable
        style={styles.control}
        onPress={onOpenNotifications}
        accessibilityRole="button"
        accessibilityLabel={newsCount > 0 ? `Notifications, ${newsCount} new` : 'Notifications'}
      >
        <View>
          <Image source={BELL_IMAGE} style={styles.bell} />
          {newsCount > 0 ? (
            <View style={styles.badge}>
              <NestledText variant="badge" color={colors.meaning.onNeedsYou}>
                {newsCount}
              </NestledText>
            </View>
          ) : null}
        </View>
      </Pressable>
      <Pressable
        style={styles.control}
        onPress={onOpenSettings}
        accessibilityRole="button"
        accessibilityLabel="House settings"
      >
        <Image source={KNOB_IMAGE} style={styles.knob} />
      </Pressable>
      <View style={styles.faces} accessible accessibilityRole="text" accessibilityLabel={names}>
        {faces.map(face => (
          <Face key={face.key} initial={face.initial} tone={face.tone} size="header" />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  control: {
    width: layout.touchTarget.minimum,
    height: layout.touchTarget.minimum,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bell: {
    width: BELL_SIZE,
    height: BELL_SIZE,
  },
  knob: {
    width: KNOB_SIZE,
    height: KNOB_SIZE,
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -8,
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    borderRadius: BADGE_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.meaning.needsYou,
  },
  faces: {
    flexDirection: 'row',
    gap: spacing.xsmall,
    marginLeft: spacing.xsmall,
  },
});
