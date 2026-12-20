import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import Sizes from '@src/theme/sizes';

// Wide layouts group each form section in its own card.
function useSectionCardStyle() {
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();

  if (!isWide) return null;

  return {
    backgroundColor: colors.background.secondary,
    borderColor: colors.border.default,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.xl,
    paddingBottom: Sizes.spacing.md,
    marginBottom: Sizes.spacing.lg,
  } as const;
}

export default useSectionCardStyle;
