import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginHorizontal: Sizes.spacing.lg,
    paddingVertical: Sizes.spacing.lg,
    borderRadius: Sizes.borderRadius.lg,
    marginBottom: Sizes.spacing.lg,
    borderWidth: 1,
  },
  statsContainerWide: {
    marginHorizontal: 0,
  },
  statItem: {
    alignItems: 'center',
    minWidth: 72,
  },
  statValue: {
    ...Typography.headline.sm,
  },
  statValueSkeleton: {
    width: 44,
    height: 22,
    borderRadius: 6,
  },
  statLabel: {
    ...Typography.body.sm,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 36,
  },
  reputationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  reputationSkeletonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  reputationSkeletonIcon: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
});

export default styles;
