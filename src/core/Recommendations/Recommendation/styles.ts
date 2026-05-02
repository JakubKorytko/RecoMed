import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  card: {
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
    marginBottom: Sizes.spacing.md,
  },
  body: {
    ...Typography.body.lg,
    marginBottom: Sizes.spacing.xs,
  },
  meta: {
    ...Typography.body.md,
    marginBottom: Sizes.spacing.xs,
  },
  finalBadge: {
    ...Typography.label.md,
    marginBottom: Sizes.spacing.xs,
  },
  row: {
    gap: Sizes.spacing.sm,
    marginTop: Sizes.spacing.md,
  },
  actionButton: {
    width: '100%',
  },
});

export default styles;
