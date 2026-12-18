import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import type { SizeVariants } from '@src/theme/types';

const avatarSizes = {
  xs: {
    fontSize: 9,
    size: 22,
  },
  sm: {
    fontSize: 12,
    size: 32,
  },
  md: {
    fontSize: 16,
    size: 44,
  },
  lg: {
    fontSize: 20,
    size: 56,
  },
  xl: {
    fontSize: 28,
    size: 80,
  },
} as const satisfies SizeVariants;

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  image: {},
  fallback: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    fontFamily: fonts.semibold,
  },
  statusIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
});

const getImageStyle = (dimension: number) => ({
  width: dimension,
  height: dimension,
  borderRadius: dimension / 2,
});

export default styles;
export { getImageStyle, avatarSizes };
