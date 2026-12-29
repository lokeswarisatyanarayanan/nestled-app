import React from 'react';
import { StyleSheet, View } from 'react-native';

import { colors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { shadows } from '../../theme/shadows';

const SWITCH = layout.switch;

export function SwitchKnob({ on }: { on: boolean }) {
  return (
    <View
      testID={on ? 'switch-on' : 'switch-off'}
      style={[
        styles.track,
        { backgroundColor: on ? colors.switch.on : colors.switch.off },
        on ? styles.on : null,
      ]}
    >
      <View style={styles.knob} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: SWITCH.width,
    height: SWITCH.height,
    padding: SWITCH.padding,
    borderRadius: SWITCH.height / 2,
    flexDirection: 'row',
  },
  on: {
    justifyContent: 'flex-end',
  },
  knob: {
    width: SWITCH.knob,
    height: SWITCH.knob,
    borderRadius: SWITCH.knob / 2,
    backgroundColor: colors.switch.knob,
    ...shadows.small,
  },
});
