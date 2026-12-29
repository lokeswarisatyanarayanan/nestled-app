import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ChromeSkeletonList } from '@/library/design/components/feedback/ChromeSkeleton';
import { Page } from '@/library/design/components/foundation/Page';
import { SegmentedTabs } from '@/library/design/components/inputs/SegmentedTabs';
import { HeaderPill } from '@/library/design/components/navigation/HeaderPill';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { layout } from '@/library/design/theme/constants';
import { radius } from '@/library/design/theme/radius';

import { KitchenView } from './components/KitchenView';
import { ToGetView } from './components/ToGetView';
import { useKitchenView } from './useKitchenView';
import { useShoppingScreen } from './useShoppingScreen';
import { useToGetView } from './useToGetView';

const ROW_SHAPE = { width: '100%' as const, height: layout.row.regular, borderRadius: radius.box };
const LOADING_SHAPES = [
  { width: '100%' as const, height: layout.control.addField, borderRadius: radius.field },
  ROW_SHAPE,
  ROW_SHAPE,
  ROW_SHAPE,
];

export function ShoppingScreen() {
  const shopping = useShoppingScreen();
  const toGet = useToGetView();
  const kitchen = useKitchenView(shopping.visit);
  const showsKitchen = shopping.view === 'kitchen';
  const isLoading = showsKitchen ? kitchen.isLoading : toGet.isLoading;
  const mainButton = showsKitchen || isLoading ? null : toGet.mainButton;

  return (
    <Page
      header={
        <ScreenHeader
          title="Shopping"
          titleSize="tab"
          accessory={
            showsKitchen && !kitchen.isEmpty ? (
              <HeaderPill
                label="Edit"
                accessibilityLabel="Edit kitchen"
                onPress={shopping.editKitchen}
              />
            ) : undefined
          }
        />
      }
      mainButton={
        mainButton ? (
          <NestledButton label={mainButton.label} onPress={mainButton.onPress} />
        ) : undefined
      }
    >
      <SegmentedTabs tabs={shopping.tabs} value={shopping.view} onChange={shopping.showView} />
      {isLoading ? (
        <ChromeSkeletonList
          shapes={LOADING_SHAPES}
          accessibilityLabel={showsKitchen ? 'Loading the kitchen' : 'Loading the list'}
        />
      ) : null}
      {!isLoading && showsKitchen ? <KitchenView kitchen={kitchen} /> : null}
      {!isLoading && !showsKitchen ? (
        <ToGetView toGet={toGet} onCheckKitchen={() => shopping.showView('kitchen')} />
      ) : null}
    </Page>
  );
}
