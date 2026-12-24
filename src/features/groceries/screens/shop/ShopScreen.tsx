import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Page } from '@/library/design/components/foundation/Page';
import { Section } from '@/library/design/components/foundation/Section';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { TickRow } from '@/library/design/components/rows/TickRow';
import { layout } from '@/library/design/theme/constants';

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
            <TickRow
              key={row.id}
              title={row.name}
              subtitle={row.memo || undefined}
              value={row.quantity || undefined}
              checked={false}
              size="large"
              tickSize={layout.tick.shop}
              onToggle={row.toggle}
              accessibilityHint="Puts it in the trolley"
            />
          ))}
        </Section>
      ) : null}
      <AddToListField startsPicked toastAboveButtons={1} onTypingChange={shop.setIsTyping} />
      {!shop.isTyping && shop.hasBought ? (
        <Section title={shop.trolleyHeading}>
          {shop.trolleyRows.map(row => (
            <TickRow
              key={row.id}
              title={row.name}
              value={row.quantity || undefined}
              checked
              size="done"
              tickSize={layout.tick.shopDone}
              strikeWhenChecked
              onToggle={row.toggle}
              accessibilityHint="Takes it out of the trolley"
            />
          ))}
        </Section>
      ) : null}
    </Page>
  );
}
