import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  dimmed: {
    opacity: 0.7,
  },
  revealed: {
    opacity: 1,
  },
  tips: {
    gap: Sizes.spacing.xs,
  },
  tip: {
    ...Typography.body.sm,
  },
  divider: {
    marginTop: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.md,
    borderTopWidth: 1,
  },
  guidelinesTitle: {
    ...Typography.label.md,
    marginBottom: Sizes.spacing.xs,
  },
  guidelines: {
    ...Typography.body.sm,
    lineHeight: 18,
  },
});

export default styles;
