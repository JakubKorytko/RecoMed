import React from 'react';
import { Platform, Switch as RNSwitch } from 'react-native';
import type { SwitchProps } from 'react-native';

// react-native-web paints the "on" thumb with its own teal unless activeThumbColor is set.
const webThumb = (thumbColor: SwitchProps['thumbColor']) =>
  Platform.OS === 'web' ? { activeThumbColor: thumbColor } : {};

function Switch({ thumbColor, ...rest }: SwitchProps) {
  return (
    <RNSwitch thumbColor={thumbColor} {...webThumb(thumbColor)} {...rest} />
  );
}

export default Switch;
