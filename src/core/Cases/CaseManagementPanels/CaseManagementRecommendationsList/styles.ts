import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  card: {
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
    marginBottom: Sizes.spacing.lg,
  },
  title: {
    ...Typography.title.md,
    marginBottom: Sizes.spacing.md,
  },
  row: {
    marginBottom: Sizes.spacing.sm,
  },
  action: {
    ...Typography.body.lg,
  },
  meta: {
    ...Typography.body.md,
  },
  warningText: {
    ...Typography.body.md,
    marginTop: Sizes.spacing.xs,
  },
  linkRow: {
    marginBottom: Sizes.spacing.md,
  },
  linkButton: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    paddingVertical: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.md,
  },
  linkText: {
    ...Typography.title.md,
  },
  recommendationCard: {
    marginBottom: Sizes.spacing.lg,
  },
  sectionList: {
    maxHeight: 420,
  },
  approveButton: {
    marginTop: Sizes.spacing.sm,
  },
  compactEmptyState: {
    paddingVertical: Sizes.spacing.lg,
    paddingHorizontal: Sizes.spacing.md,
  },
});

export default styles;
