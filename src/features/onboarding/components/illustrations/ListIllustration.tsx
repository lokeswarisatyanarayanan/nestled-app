import React from 'react';
import { View, Image, type ViewStyle } from 'react-native';

import { layout } from '@library/design/theme';

interface Props {
  size?: number;
  cardStyle: ViewStyle;
}

export function ListIllustration({ size = layout.illustration.defaultSize, cardStyle }: Props) {
  const imageSize = size * layout.illustration.imageRatio;
  const borderRadius = size * layout.illustration.borderRadiusRatio;

  return (
    <View style={[cardStyle, { width: size, height: size, borderRadius }]}>
      <Image
        source={require('@assets/icons/onboarding-2.png')}
        style={{ width: imageSize, height: imageSize }}
        resizeMode="contain"
      />
    </View>
  );
}
