import { useWindowDimensions } from 'react-native';
import Breakpoints, { getResponsiveLayout } from '@src/theme/breakpoints';

function useResponsiveLayout() {
  const { width } = useWindowDimensions();
  const layout = getResponsiveLayout(width);

  return {
    width,
    layout,
    isWide: layout === 'wide',
    isCompact: layout === 'compact',
    breakpoints: Breakpoints,
  };
}

export default useResponsiveLayout;
