import React from 'react';
import { View } from 'react-native';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import { ChromeSkeletonList } from '@/library/design/components/feedback/ChromeSkeleton';
import { ThinBar } from '@/library/design/components/feedback/ThinBar';
import { Page } from '@/library/design/components/foundation/Page';
import { Section } from '@/library/design/components/foundation/Section';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { ListRow } from '@/library/design/components/rows/ListRow';

import type { OwesBoxAction } from './owesBox';
import { useMoneyScreen } from './useMoneyScreen';
import { CoinDrop } from '../../components/CoinDrop';
import { MoneyUnavailable } from '../../components/MoneyUnavailable';
import { MonthButtons } from '../../components/MonthButtons';
import { Paragraph } from '../../components/Paragraph';
import { SettledBox } from '../../components/SettledBox';

const LOADING_SHAPES = [
  { width: '100%' as const, height: 150, borderRadius: 8 },
  { width: '100%' as const, height: 44, borderRadius: 8 },
  { width: '100%' as const, height: 64, borderRadius: 8 },
  { width: '100%' as const, height: 64, borderRadius: 8 },
];

interface OwesBoxActionButtonProps {
  action: OwesBoxAction;
  onOpenSettle: () => void;
  onTakeBack: () => void;
}

function OwesBoxActionButton({ action, onOpenSettle, onTakeBack }: OwesBoxActionButtonProps) {
  if (action === 'ask') {
    return <NestledButton label="Ask to settle" size="medium" onPress={onOpenSettle} />;
  }
  if (action === 'paid') {
    return <NestledButton label="I have paid" size="medium" onPress={onOpenSettle} />;
  }
  if (action === 'look') {
    return (
      <NestledButton label="Have a look" variant="light" size="medium" onPress={onOpenSettle} />
    );
  }
  if (action === 'takeBack') {
    return (
      <NestledButton label="Take it back" variant="outlined" size="medium" onPress={onTakeBack} />
    );
  }
  return null;
}

export function MoneyScreen() {
  const money = useMoneyScreen();
  const { owesBox } = money;
  const { fraction, isOver, ...spent } = money.spent;

  return (
    <Page
      header={
        <ScreenHeader
          title={money.monthName}
          titleSize="month"
          accessory={
            <MonthButtons onGoBefore={money.goToMonthBefore} onGoAfter={money.goToMonthAfter} />
          }
        />
      }
      mainButton={
        money.isCurrentMonth ? (
          <NestledButton label="Add a bill" onPress={money.addBill} />
        ) : undefined
      }
    >
      {money.hasFailed ? <MoneyUnavailable onTryAgain={money.tryAgain} /> : null}
      {!money.hasFailed && money.isLoading ? <ChromeSkeletonList shapes={LOADING_SHAPES} /> : null}
      {!money.hasFailed && !money.isLoading ? (
        <>
          {money.isCurrentMonth && owesBox.isSettled ? (
            <SettledBox title={owesBox.title} text={owesBox.text} lands={money.coinsLand} />
          ) : null}
          {money.isCurrentMonth && !owesBox.isSettled ? (
            <View>
              <MessageBox
                title={owesBox.title}
                number={owesBox.number ?? undefined}
                numberTone={owesBox.youOwe ? 'needsYou' : undefined}
                text={owesBox.text || undefined}
                tone="soft"
              >
                {owesBox.action ? (
                  <OwesBoxActionButton
                    action={owesBox.action}
                    onOpenSettle={money.openSettle}
                    onTakeBack={money.takeBackSettle}
                  />
                ) : null}
              </MessageBox>
              <CoinDrop dropKey={money.coinDropKey} />
            </View>
          ) : null}
          {money.showsSpent ? (
            <Section title={money.isCurrentMonth ? 'This month' : 'The month'}>
              <ListRow
                size="home"
                {...spent}
                below={
                  fraction === null ? undefined : <ThinBar fraction={fraction} isOver={isOver} />
                }
              />
            </Section>
          ) : null}
          <Section title="Bills">
            {money.rows.map(({ key, ...row }) => (
              <ListRow key={key} size="tall" valueVariant="rowAmount" {...row} />
            ))}
          </Section>
          {money.isCurrentMonth && money.rows.length === 0 ? (
            <Paragraph text="Nothing logged yet. Finish a shop or add a bill." />
          ) : null}
          {!money.isCurrentMonth && money.pastMonthText ? (
            <Paragraph text={money.pastMonthText} />
          ) : null}
        </>
      ) : null}
    </Page>
  );
}
