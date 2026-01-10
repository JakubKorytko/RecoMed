import type { Ionicons } from '@expo/vector-icons';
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

const getDefaultIcon = (
  variant: InfoBannerVariant,
): keyof typeof Ionicons.glyphMap => {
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

export { getVariantColor, getDefaultIcon };
