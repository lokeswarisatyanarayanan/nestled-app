import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ChromeSkeletonList } from '@/library/design/components/feedback/ChromeSkeleton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { HeaderPill } from '@/library/design/components/navigation/HeaderPill';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { layout } from '@/library/design/theme/constants';
import { radius } from '@/library/design/theme/radius';

import { ListBody } from './components/ListBody';
import { useListScreen } from './useListScreen';
import { AddToListField } from '../../components/addToList/AddToListField';

const ROW_SHAPE = { width: '100%' as const, height: layout.row.regular, borderRadius: radius.box };
const LOADING_SHAPES = [
  { width: '60%' as const, height: layout.header.height, borderRadius: radius.box },
  { width: '100%' as const, height: layout.control.addField, borderRadius: radius.field },
  ROW_SHAPE,
  ROW_SHAPE,
  ROW_SHAPE,
];

export function ListScreen() {
  const list = useListScreen();

  if (list.isLoading) {
    return (
      <Screen hasTabBarBelow header={<ScreenHeader screenName="List" />}>
        <ChromeSkeletonList shapes={LOADING_SHAPES} accessibilityLabel="Loading the list" />
      </Screen>
    );
  }

  return (
    <Screen
      hasTabBarBelow
      header={
        <ScreenHeader
          title={list.title}
          count={list.count}
          titleSize="tab"
          accessory={
            <HeaderPill
              label="Kitchen"
              accessibilityLabel="Check the kitchen"
              onPress={list.openKitchen}
            />
          }
        />
      }
      mainButton={
        list.showsStartShopping ? (
          <NestledButton label="Start shopping" onPress={list.startShopping} />
        ) : undefined
      }
    >
      <ListBody list={list}>
        <AddToListField
          label={list.addLabel}
          aboveTabBar
          suggestsOftenBought={list.suggestsOftenBought}
          onTypingChange={list.setIsTyping}
        />
      </ListBody>
    </Screen>
  );
}
