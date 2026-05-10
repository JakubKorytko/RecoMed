import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  section: {
    marginBottom: Sizes.spacing.lg,
  },
  summaryCard: {
    marginBottom: Sizes.spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
    flex: 1,
  },
  summaryCount: {
    ...Typography.headline.md,
  },
  summaryLabel: {
    ...Typography.body.sm,
    marginTop: 2,
  },
  summaryDivider: {
    width: 1,
    height: 40,
  },
  interactionCard: {
    marginBottom: Sizes.spacing.sm,
  },
  warningNotice: {
    marginBottom: Sizes.spacing.md,
  },
  warningCard: {
    marginBottom: Sizes.spacing.sm,
  },
  warningHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Sizes.spacing.sm,
  },
  warningDrug: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    flex: 1,
  },
  warningDrugName: {
    ...Typography.label.md,
  },
  warningTitle: {
    ...Typography.label.md,
    marginBottom: Sizes.spacing.xs,
  },
  warningDescription: {
    ...Typography.body.md,
    marginBottom: Sizes.spacing.md,
    lineHeight: 22,
  },
  interactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Sizes.spacing.sm,
  },
  interactionDrugs: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    flex: 1,
  },
  interactionDrugName: {
    ...Typography.label.md,
  },
  interactionDescription: {
    ...Typography.body.md,
    marginBottom: Sizes.spacing.md,
    lineHeight: 22,
  },
  recommendationBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Sizes.spacing.sm,
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
  },
  recommendationText: {
    ...Typography.body.sm,
    flex: 1,
    lineHeight: 20,
  },
});

export default styles;
