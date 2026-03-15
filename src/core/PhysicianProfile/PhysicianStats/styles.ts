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
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    ...Typography.headline.sm,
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
});

export default styles;
