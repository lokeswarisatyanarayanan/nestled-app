import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import { ChromeSkeletonList } from '@/library/design/components/feedback/ChromeSkeleton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { SectionHeading } from '@/library/design/components/foundation/SectionHeading';
import { ChipPicker } from '@/library/design/components/inputs/ChipPicker';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { ListRow } from '@/library/design/components/rows/ListRow';

import type { OwesBoxAction } from './owesBox';
import { useMoneyScreen } from './useMoneyScreen';
import { MoneyUnavailable } from '../../components/MoneyUnavailable';
import { MonthStepper } from '../../components/MonthStepper';
import { Paragraph } from '../../components/Paragraph';
import { SettledStamp } from '../../components/SettledStamp';
import { SpendBars } from '../../components/SpendBars';

const LOADING_SHAPES = [
  { width: '100%' as const, height: 150, borderRadius: 8 },
  { width: '100%' as const, height: 110, borderRadius: 8 },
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
    <Screen
      hasTabBarBelow
      header={
        <ScreenHeader
          title="Money"
          accessory={
            <MonthStepper
              monthName={money.monthName}
              onGoBefore={money.goToMonthBefore}
              onGoAfter={money.goToMonthAfter}
            />
          }
        />
      }
      footer={<NestledButton label="Log a bill" onPress={money.logBill} />}
    >
      {money.hasFailed ? <MoneyUnavailable onTryAgain={money.tryAgain} /> : null}
      {!money.hasFailed && money.isLoading ? <ChromeSkeletonList shapes={LOADING_SHAPES} /> : null}
      {!money.hasFailed && !money.isLoading ? (
        <>
          <SpendBars {...money.spend} />
          {money.isCurrentMonth ? (
            <>
              <MessageBox
                title={owesBox.title}
                number={owesBox.number ?? undefined}
                text={owesBox.text || undefined}
                tone={owesBox.tone}
                stamp={owesBox.isSettled ? <SettledStamp /> : undefined}
              >
                {owesBox.action ? (
                  <OwesBoxActionButton
                    action={owesBox.action}
                    onOpenSettle={money.openSettle}
                    onTakeBack={money.takeBackSettle}
                  />
                ) : null}
              </MessageBox>
              <SectionHeading text="This month" />
              {money.rows.length > 0 ? (
                money.rows.map(({ key, ...row }) => <ListRow key={key} {...row} />)
              ) : (
                <Paragraph text="Nothing logged yet. Finish a shop or log a bill." />
              )}
            </>
          ) : (
            <Paragraph text={money.pastMonthText} />
          )}
          <ChipPicker groups={money.budgetGroups} onToggle={money.chooseBudget} />
        </>
      ) : null}
    </Screen>
  );
}
