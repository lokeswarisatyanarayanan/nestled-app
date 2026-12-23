import React, { useEffect } from 'react';
import { Image, View } from 'react-native';

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
  cancelAnimation,
} from 'react-native-reanimated';

import { NestledText } from '@components/Core';
import { useTheme } from '@library/design/hooks';
import { layout, animation, typography } from '@library/design/theme';

import { tabIconStyles } from './styles';

const ICONS = {
  home: require('@assets/icons/home.png'),
  cart: require('@assets/icons/cart.png'),
  letters: require('@assets/icons/letters.png'),
  inventory: require('@assets/icons/inventory.png'),
} as const;

const TAB_LABELS = {
  home: 'Home',
  cart: 'Cart',
  letters: 'Letters',
  inventory: 'Inventory',
} as const;

type IconKey = keyof typeof ICONS;

export interface NestledTabIconProps {
  routeName: string;
  focused: boolean;
}

export function NestledTabIcon({ routeName, focused }: NestledTabIconProps) {
  const { colors, spacing } = useTheme();
  const icon = ICONS[routeName as IconKey];
  const label = TAB_LABELS[routeName as IconKey];

  const scale = useSharedValue(1);
  const rotate = useSharedValue(0);

  const iconSize = focused ? layout.tabBar.iconSize.focused : layout.tabBar.iconSize.default;

  const tabLabelStyle = {
    marginTop: spacing.xxsmall,
    textAlign: 'center' as const,
    minWidth: layout.tabBar.labelWidth.min,
    maxWidth: layout.tabBar.labelWidth.max,
    fontFamily: focused ? typography.fonts.primary.semiBold : typography.fonts.primary.regular,
  };

  const triggerAnimation = () => {
    cancelAnimation(scale);
    cancelAnimation(rotate);

    scale.value = 1;
    scale.value = withSpring(animation.scale.active, animation.spring.default);

    rotate.value = withSequence(
      withTiming(animation.rotation.wiggle, { duration: animation.timing.fast }),
      withTiming(-animation.rotation.wiggle, { duration: animation.timing.fast }),
      withTiming(0, { duration: animation.timing.normal }),
    );
  };

  useEffect(() => {
    if (focused) {
      triggerAnimation();
    } else {
      scale.value = withSpring(1);
      rotate.value = withSpring(0);
    }
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { rotate: `${rotate.value}deg` }],
  }));

  return (
    <View style={tabIconStyles.wrapper}>
      <Animated.View
        style={[
          tabIconStyles.iconContainer,
          {
            backgroundColor: focused ? colors.background.secondary : colors.background.surface,
            borderColor: focused ? colors.border.highlight : colors.border.default,
            borderWidth: focused ? layout.border.thick : layout.border.thin,
          },
          animatedStyle,
        ]}
      >
        <Image
          source={icon}
          style={{
            width: iconSize,
            height: iconSize,
            opacity: focused ? 1 : layout.opacity.inactive,
          }}
          resizeMode="contain"
        />
      </Animated.View>

      <NestledText numberOfLines={1} variant="caption" style={tabLabelStyle}>
        {label}
      </NestledText>
    </View>
  );
}
