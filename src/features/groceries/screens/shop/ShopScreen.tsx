import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { TickRow } from '@/library/design/components/rows/TickRow';

import { useShopScreen } from './useShopScreen';

export function ShopScreen() {
  const shop = useShopScreen();

  return (
    <Screen
      surface="ink"
      header={
        <ScreenHeader
          title={shop.title}
          titleSize="large"
          step="Works with no signal"
          back={{ label: 'Leave', onPress: shop.goBack }}
        />
      }
      footer={
        <>
          <NestledButton label="Add something" variant="outlined" onPress={shop.addSomething} />
          <NestledButton label={shop.finishLabel} onPress={shop.finish} />
        </>
      }
    >
      {shop.items.map(item => (
        <TickRow
          key={item.id}
          title={item.name}
          size="large"
          checked={item.isPicked}
          strikeWhenChecked
          onToggle={() => shop.togglePicked(item.id, item.isPicked)}
        />
      ))}
    </Screen>
  );
}
