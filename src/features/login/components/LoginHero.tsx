import React from 'react';
import { View, Image } from 'react-native';

import { useStyles } from '../screen/styles';

export function LoginHero() {
  const { hero } = useStyles();

  return (
    <View style={hero.container}>
      <View style={hero.frame}>
        <Image
          source={require('@assets/images/login-hero.png')}
          style={hero.image}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}
