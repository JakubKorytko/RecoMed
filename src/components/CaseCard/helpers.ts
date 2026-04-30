import type { ThemeColors } from '@src/theme/colors';

const getStatusColors = (
  colors: ThemeColors,
): Record<string, { bg: string; text: string }> => ({
  draft: { bg: colors.background.tertiary, text: colors.neutral[400] },
  in_review: { bg: 'rgba(245, 158, 11, 0.15)', text: colors.warning },
  awaiting_clarification: {
    bg: 'rgba(245, 158, 11, 0.15)',
    text: colors.warning,
  },
  escalated: { bg: 'rgba(239, 68, 68, 0.15)', text: colors.error },
  approved: { bg: 'rgba(16, 185, 129, 0.15)', text: colors.success },
  updated: { bg: 'rgba(59, 130, 246, 0.15)', text: colors.info },
  closed: { bg: colors.neutral[800], text: colors.neutral[400] },
  reopened: { bg: 'rgba(245, 158, 11, 0.15)', text: colors.warning },
});

export { getStatusColors };
