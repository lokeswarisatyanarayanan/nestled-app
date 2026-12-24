import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Page } from '@/library/design/components/foundation/Page';
import { Section } from '@/library/design/components/foundation/Section';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { ShopRow } from './components/ShopRow';
import { useShopScreen } from './useShopScreen';
import { AddToListField } from '../../components/addToList/AddToListField';

export function ShopScreen() {
  const shop = useShopScreen();

  return (
    <Page
      surface="ink"
      contentStartsWith="part"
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
        <Section>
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
        </Section>
      ) : null}
      <AddToListField startsPicked toastAboveButtons={1} onTypingChange={shop.setIsTyping} />
      {!shop.isTyping && shop.hasBought ? (
        <Section title={shop.trolleyHeading}>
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
        </Section>
      ) : null}
    </Page>
  );
}
