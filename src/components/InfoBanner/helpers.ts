import withAlpha from '@src/theme/withAlpha';
import type { Ionicon } from '@src/types/misc';
import type { InfoBannerVariant } from '@components/InfoBanner/types';
import type { ThemeColors } from '@src/theme/colors';

const getVariantColor = (variant: InfoBannerVariant, colors: ThemeColors) => {
  switch (variant) {
    case 'error':
      return colors.error;
    case 'warning':
      return colors.warning;
    case 'success':
      return colors.success;
    case 'info':
    default:
      return colors.info;
  }
};

const getDefaultIcon = (variant: InfoBannerVariant): Ionicon => {
  switch (variant) {
    case 'error':
      return 'alert-circle';
    case 'warning':
      return 'warning';
    case 'success':
      return 'checkmark-circle';
    case 'info':
    default:
      return 'information-circle';
  }
};

type SurfaceColorsArgs = {
  muted: boolean;
  variantColor: string;
  colors: ThemeColors;
};

const getSurfaceColors = ({
  muted,
  variantColor,
  colors,
}: SurfaceColorsArgs) => {
  if (muted) {
    return {
      backgroundColor: colors.background.secondary,
      borderColor: colors.border.default,
    };
  }
  return {
    backgroundColor: withAlpha(variantColor, 'subtle'),
    borderColor: withAlpha(variantColor, 'medium'),
  };
};

export { getDefaultIcon, getSurfaceColors, getVariantColor };
