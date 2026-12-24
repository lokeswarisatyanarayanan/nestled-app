import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import { ChromeSkeletonList } from '@/library/design/components/feedback/ChromeSkeleton';
import { Page } from '@/library/design/components/foundation/Page';
import { Section } from '@/library/design/components/foundation/Section';
import { Stack } from '@/library/design/components/foundation/Stack';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { ListRow } from '@/library/design/components/rows/ListRow';

import type { OwesBoxAction } from './owesBox';
import { useMoneyScreen } from './useMoneyScreen';
import { MoneyUnavailable } from '../../components/MoneyUnavailable';
import { MonthButtons } from '../../components/MonthButtons';
import { Paragraph } from '../../components/Paragraph';
import { SettledBox } from '../../components/SettledBox';
import { SpentBar } from '../../components/SpentBar';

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
      mainButton={<NestledButton label="Log a bill" onPress={money.logBill} />}
    >
      {money.hasFailed ? <MoneyUnavailable onTryAgain={money.tryAgain} /> : null}
      {!money.hasFailed && money.isLoading ? <ChromeSkeletonList shapes={LOADING_SHAPES} /> : null}
      {!money.hasFailed && !money.isLoading ? (
        <>
          {money.isCurrentMonth && owesBox.isSettled ? (
            <SettledBox title={owesBox.title} text={owesBox.text} lands={money.coinsLand} />
          ) : null}
          {money.isCurrentMonth && !owesBox.isSettled ? (
            <MessageBox
              title={owesBox.title}
              number={owesBox.number ?? undefined}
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
          ) : null}
          <Stack gap={money.rows.length > 0 ? 'together' : 'nextToEachOther'}>
            {money.showsSpent ? (
              <SpentBar
                {...money.spent}
                onPlan={money.isCurrentMonth ? money.planTheMonth : undefined}
              />
            ) : null}
            {money.rows.length > 0 ? (
              <Section>
                {money.rows.map(({ key, ...row }) => (
                  <ListRow key={key} {...row} showsMore={money.isCurrentMonth} />
                ))}
              </Section>
            ) : null}
            {money.isCurrentMonth && money.rows.length === 0 ? (
              <Paragraph text="Nothing logged yet. Finish a shop or log a bill." />
            ) : null}
            {!money.isCurrentMonth && money.pastMonthText ? (
              <Paragraph text={money.pastMonthText} />
            ) : null}
          </Stack>
        </>
      ) : null}
    </Page>
  );
}
