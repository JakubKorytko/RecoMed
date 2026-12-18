import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  statusPlaceholder: {
    minHeight: 60,
    borderRadius: 12,
  },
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
  historyRow: {
    marginBottom: Sizes.spacing.sm,
    paddingBottom: Sizes.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(148, 163, 184, 0.15)',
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
  transitionsContainer: {
    marginBottom: Sizes.spacing.lg,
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
  transitionButtonsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.sm,
  },
  transitionButton: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.xs,
    marginTop: Sizes.spacing.xs,
  },
  transitionButtonText: {
    ...Typography.label.md,
    textTransform: 'capitalize',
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
