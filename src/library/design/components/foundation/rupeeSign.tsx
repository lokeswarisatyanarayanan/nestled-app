import React from 'react';
import { Text } from 'react-native';

import { typography } from '../../theme/typography';

export function withRupeeSign(children: React.ReactNode, fontSize: number): React.ReactNode {
  const signStyle = {
    fontFamily: typography.fonts.primary.bold,
    fontSize: fontSize * typography.rupeeSignScale,
    letterSpacing: 0,
  };

  return React.Children.map(children, child => {
    if (typeof child !== 'string' || !child.includes(typography.rupeeSign)) return child;

    return child.split(typography.rupeeSign).map((part, index) => (
      <React.Fragment key={`${index}-${part}`}>
        {index > 0 ? <Text style={signStyle}>{typography.rupeeSign}</Text> : null}
        {part}
      </React.Fragment>
    ));
  });
}
