import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import withAlpha from '@src/theme/withAlpha';
import Sizes from '@src/theme/sizes';
import type { TextStyle, ViewStyle } from 'react-native';
import type { SizeVariants } from '@src/theme/types';
import type {
  ButtonProps,
  ButtonVariantStyleArgs,
} from '@components/Button/types';
import type { ThemeColors } from '@src/theme/colors';

const buttonSizes = {
  sm: {
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    fontSize: 12,
  },
  md: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingVertical: Sizes.spacing.md,
    fontSize: 14,
  },
  lg: {
    paddingHorizontal: Sizes.spacing.xl,
    paddingVertical: Sizes.spacing.lg,
    fontSize: 16,
  },
} as const satisfies SizeVariants;

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Sizes.borderRadius.md,
  },
  fullWidth: {
    width: '100%',
  },
  text: {
    fontFamily: fonts.semibold,
  },
  textWithLeftIcon: {
    marginLeft: Sizes.spacing.sm,
  },
  textWithRightIcon: {
    marginRight: Sizes.spacing.sm,
  },
});

type HoverBackgroundArgs = {
  variant: ButtonProps['variant'];
  colors: ThemeColors;
  borderColor: ViewStyle['borderColor'];
};

const getHoverBackground = ({
  variant,
  colors,
  borderColor,
}: HoverBackgroundArgs) => {
  const outlineTint =
    borderColor ?? (variant === 'outline' ? colors.primary[500] : null);
  if (typeof outlineTint === 'string') return withAlpha(outlineTint, 'soft');
  if (variant === 'ghost') return withAlpha(colors.primary[500], 'subtle');
  if (variant === 'secondary') return colors.secondary[400];
  return colors.primary[400];
};

const getVariantStyles = ({
  disabled,
  colors,
  variant,
}: ButtonVariantStyleArgs): { container: ViewStyle; text: TextStyle } => {
  switch (variant) {
    case 'primary':
      return {
        container: {
          backgroundColor: disabled
            ? colors.background.tertiary
            : colors.primary[500],
        },
        text: { color: disabled ? colors.text.tertiary : '#FFFFFF' },
      };
    case 'secondary':
      return {
        container: {
          backgroundColor: disabled
            ? colors.secondary[800]
            : colors.secondary[500],
        },
        text: { color: '#FFFFFF' },
      };
    case 'outline':
      return {
        container: {
          backgroundColor: 'transparent',
          borderWidth: 1.5,
          borderColor: disabled ? colors.neutral[600] : colors.primary[500],
        },
        text: { color: disabled ? colors.neutral[600] : colors.primary[500] },
      };
    case 'ghost':
      return {
        container: { backgroundColor: 'transparent' },
        text: { color: disabled ? colors.neutral[600] : colors.primary[500] },
      };
    default:
      return {
        container: {},
        text: {},
      };
  }
};

export default styles;
export { buttonSizes, getHoverBackground, getVariantStyles };
