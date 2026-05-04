import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  card: {
    marginBottom: Sizes.spacing.lg,
  },
  header: {
    marginBottom: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.lg,
    borderBottomWidth: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  name: {
    ...Typography.headline.md,
  },
  generic: {
    ...Typography.body.md,
    marginTop: 4,
  },
  manufacturer: {
    ...Typography.body.sm,
    marginTop: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  section: {
    marginBottom: Sizes.spacing.lg,
  },
  sectionTitle: {
    ...Typography.title.sm,
    marginBottom: Sizes.spacing.sm,
  },
  summaryBlock: {
    marginBottom: Sizes.spacing.md,
  },
  summaryTitle: {
    ...Typography.title.sm,
    marginBottom: Sizes.spacing.xs,
  },
  summaryText: {
    ...Typography.body.md,
  },
  emptyText: {
    ...Typography.body.md,
    textAlign: 'center',
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
  },
  linkButtonText: {
    ...Typography.label.md,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Sizes.spacing.xs,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 6,
    marginRight: Sizes.spacing.sm,
  },
  bulletText: {
    ...Typography.body.md,
    flex: 1,
  },
  sideEffectsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.sm,
  },
  sideEffectChip: {
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.xs,
    borderRadius: Sizes.borderRadius.full,
  },
  sideEffectText: {
    ...Typography.label.sm,
  },
  interactionItem: {
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
    marginBottom: Sizes.spacing.sm,
  },
  interactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Sizes.spacing.xs,
  },
  interactionDrug: {
    ...Typography.label.lg,
  },
  interactionDescription: {
    ...Typography.body.sm,
  },
});

export default styles;
