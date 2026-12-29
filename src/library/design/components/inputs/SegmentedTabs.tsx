import React from 'react';
import { StyleSheet, View } from 'react-native';

import { colors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { shadows } from '../../theme/shadows';
import { spacing } from '../../theme/spacing';
import { Touchable } from '../actions/Touchable';
import { NestledText } from '../foundation/NestledText';

export interface SegmentedTab<Key extends string> {
  key: Key;
  label: string;
}

export interface SegmentedTabsProps<Key extends string> {
  tabs: SegmentedTab<Key>[];
  value: Key;
  onChange: (key: Key) => void;
}

export function SegmentedTabs<Key extends string>({
  tabs,
  value,
  onChange,
}: SegmentedTabsProps<Key>) {
  return (
    <View style={styles.track} accessibilityRole="tablist">
      {tabs.map(tab => {
        const chosen = tab.key === value;

        return (
          <Touchable
            key={tab.key}
            feel="chip"
            buzz={chosen ? null : 'select'}
            sound={chosen ? undefined : 'key'}
            style={[styles.tab, chosen ? styles.chosen : null]}
            onPress={() => {
              if (!chosen) onChange(tab.key);
            }}
            accessibilityRole="tab"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected: chosen }}
          >
            <NestledText variant={chosen ? 'bodyStrong' : 'body'} numberOfLines={1}>
              {tab.label}
            </NestledText>
          </Touchable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    gap: spacing.xsmall,
    padding: spacing.xsmall,
    borderRadius: radius.card + spacing.xxsmall,
    backgroundColor: colors.segment.track,
  },
  tab: {
    flex: 1,
    minHeight: layout.control.segment,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.boxButton,
  },
  chosen: {
    backgroundColor: colors.segment.chosen,
    ...shadows.small,
  },
});
