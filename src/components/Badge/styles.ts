import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import type { BadgeVariantColors } from './types';
import type { SizeVariants } from '@src/theme/types';

const badgeSizes = {
  sm: {
    paddingVertical: 2,
    fontSize: 10,
  },
  md: {
    paddingVertical: 4,
    fontSize: 12,
  },
} as const satisfies SizeVariants;

const variantColors: BadgeVariantColors = {
  primary: { bg: Colors.primary[900], text: Colors.primary[300] },
  secondary: { bg: Colors.secondary[900], text: Colors.secondary[300] },
  success: { bg: 'rgba(16, 185, 129, 0.15)', text: Colors.success },
  warning: { bg: 'rgba(245, 158, 11, 0.15)', text: Colors.warning },
  error: { bg: 'rgba(239, 68, 68, 0.15)', text: Colors.error },
  neutral: { bg: Colors.neutral[800], text: Colors.neutral[300] },
  info: { bg: 'rgba(59, 130, 246, 0.15)', text: Colors.info },
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Sizes.borderRadius.full,
  },
  icon: {
    marginRight: 4,
  },
  label: {
    fontFamily: fonts.semibold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});

export default styles;
export { variantColors, badgeSizes };
