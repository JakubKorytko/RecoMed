import withAlpha from '@src/theme/withAlpha';
import type { ThemeColors } from '@src/theme/colors';

const getCategoryColors = (
  colors: ThemeColors,
): Record<string, { bg: string; text: string }> => ({
  drugInteraction: {
    bg: withAlpha(colors.specializations.cardiology, 'medium'),
    text: colors.specializations.cardiology,
  },
  diagnosis: {
    bg: withAlpha(colors.specializations.neurology, 'medium'),
    text: colors.specializations.neurology,
  },
  treatment: {
    bg: withAlpha(colors.specializations.oncology, 'medium'),
    text: colors.specializations.oncology,
  },
  sideEffects: {
    bg: withAlpha(colors.specializations.emergency, 'medium'),
    text: colors.specializations.emergency,
  },
  general: {
    bg: withAlpha(colors.primary[500], 'medium'),
    text: colors.primary[500],
  },
});

export { getCategoryColors };
