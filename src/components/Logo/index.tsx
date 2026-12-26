import React from 'react';
import { Image } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import type { ImageSourcePropType } from 'react-native';

const light = require('@assets/images/logo-light.png') as ImageSourcePropType;
const dark = require('@assets/images/logo-dark.png') as ImageSourcePropType;

function Logo({ size }: { size: number }) {
  const { isDarkMode } = useTheme();

  return (
    <Image
      source={isDarkMode ? dark : light}
      style={{ width: size, height: size }}
      resizeMode="contain"
    />
  );
}

export default Logo;
