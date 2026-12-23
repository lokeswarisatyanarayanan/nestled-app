import React from 'react';
import { View } from 'react-native';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { SectionHeading } from '@/library/design/components/foundation/SectionHeading';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { ShopRow } from './components/ShopRow';
import { useShopScreen } from './useShopScreen';
import { AddToListField } from '../../components/addToList/AddToListField';

export function ShopScreen() {
  const shop = useShopScreen();

  return (
    <Screen
      surface="ink"
      contentStartsWith={shop.startsWithRows ? 'rows' : 'part'}
      header={
        <ScreenHeader
          title={shop.title}
          count={shop.count}
          titleSize="shop"
          subtitle="Works with no signal"
          back={{ label: 'Leave', onPress: shop.leave }}
        />
      }
      mainButton={<NestledButton label={shop.finishLabel} variant="light" onPress={shop.finish} />}
    >
      {shop.startsWithRows ? (
        <View>
          {shop.leftRows.map(row => (
            <ShopRow
              key={row.id}
              name={row.name}
              quantity={row.quantity}
              memo={row.memo}
              isInTrolley={false}
              onToggle={row.toggle}
            />
          ))}
        </View>
      ) : null}
      <AddToListField startsPicked toastAboveButtons={1} onTypingChange={shop.setIsTyping} />
      {!shop.isTyping && shop.hasBought ? (
        <View>
          <SectionHeading text={shop.trolleyHeading} />
          {shop.trolleyRows.map(row => (
            <ShopRow
              key={row.id}
              name={row.name}
              quantity={row.quantity}
              memo={row.memo}
              isInTrolley
              onToggle={row.toggle}
            />
          ))}
        </View>
      ) : null}
    </Screen>
  );
}
