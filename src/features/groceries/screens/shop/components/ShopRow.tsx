import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { TickRingIcon } from '@/library/design/icons/TickRingIcon';
import { useSurface } from '@/library/design/surface/useSurface';
import { layout } from '@/library/design/theme/constants';
import { spacing } from '@/library/design/theme/spacing';
import { haptics } from '@/library/haptics/haptics';
import { sounds } from '@/library/sound/sounds';

interface ShopRowProps {
  name: string;
  quantity: string;
  memo: string;
  isInTrolley: boolean;
  onToggle: () => void;
}

export function ShopRow({ name, quantity, memo, isInTrolley, onToggle }: ShopRowProps) {
  const surface = useSurface();
  const spokenLabel = [name, quantity, isInTrolley ? '' : memo].filter(Boolean).join(', ');

  return (
    <Pressable
      style={[
        styles.row,
        {
          minHeight: isInTrolley ? layout.row.done : layout.row.large,
          borderBottomColor: surface.line,
        },
      ]}
      onPress={() => {
        haptics.medium();
        sounds.tick();
        onToggle();
      }}
      accessibilityRole="checkbox"
      accessibilityLabel={spokenLabel}
      accessibilityHint={isInTrolley ? 'Takes it out of the trolley' : 'Puts it in the trolley'}
      accessibilityState={{ checked: isInTrolley }}
    >
      <TickRingIcon
        checked={isInTrolley}
        ringColor={surface.text}
        tickColor={surface.onText}
        size={isInTrolley ? layout.tick.shopDone : layout.tick.shop}
      />
      <View style={styles.text}>
        <NestledText variant={isInTrolley ? 'rowTitleDone' : 'rowTitleLarge'} strike={isInTrolley}>
          {name}
        </NestledText>
        {memo && !isInTrolley ? (
          <NestledText variant="caption" color={surface.muted}>
            {memo}
          </NestledText>
        ) : null}
      </View>
      {quantity ? <NestledText variant="rowValue">{quantity}</NestledText> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.medium,
    paddingVertical: spacing.small,
    borderBottomWidth: layout.border.thin,
  },
  text: {
    flex: 1,
    minWidth: 0,
  },
});
