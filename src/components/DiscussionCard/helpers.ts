import type { ThemeColors } from '@src/theme/colors';

const getCategoryColors = (
  colors: ThemeColors,
): Record<string, { bg: string; text: string }> => ({
  drug_interaction: {
    bg: colors.specializations.cardiology + '20',
    text: colors.specializations.cardiology,
  },
  diagnosis: {
    bg: colors.specializations.neurology + '20',
    text: colors.specializations.neurology,
  },
  treatment: {
    bg: colors.specializations.oncology + '20',
    text: colors.specializations.oncology,
  },
  side_effects: {
    bg: colors.specializations.emergency + '20',
    text: colors.specializations.emergency,
  },
  general: { bg: colors.primary[500] + '20', text: colors.primary[500] },
});

export { getCategoryColors };
