import type { ThemeColors } from "@src/theme/colors";

const getStatusColors = (
  colors: ThemeColors,
): Record<string, { bg: string; text: string }> => ({
  open: { bg: "rgba(16, 185, 129, 0.15)", text: colors.success },
  in_review: { bg: "rgba(245, 158, 11, 0.15)", text: colors.warning },
  resolved: { bg: "rgba(59, 130, 246, 0.15)", text: colors.info },
  archived: { bg: colors.neutral[800], text: colors.neutral[400] },
});

export { getStatusColors };
