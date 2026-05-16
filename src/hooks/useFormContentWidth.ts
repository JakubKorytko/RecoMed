import { useWindowDimensions } from 'react-native';
import Sizes from '@src/theme/sizes';

/** Inner width of form scroll content (window minus horizontal padding). */
function useFormContentWidth(horizontalPadding = Sizes.spacing.lg): {
  windowWidth: number;
  contentWidth: number;
} {
  const { width: windowWidth } = useWindowDimensions();
  return {
    windowWidth,
    contentWidth: windowWidth - horizontalPadding * 2,
  };
}

export default useFormContentWidth;
