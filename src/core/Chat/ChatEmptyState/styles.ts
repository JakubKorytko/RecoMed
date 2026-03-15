import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Sizes.spacing.xxxl,
  },
  emptyTitle: {
    ...Typography.headline.md,
    marginTop: Sizes.spacing.lg,
  },
  emptySubtitle: {
    ...Typography.body.md,
    marginTop: Sizes.spacing.xs,
  },
  emptyHint: {
    ...Typography.body.sm,
    marginTop: Sizes.spacing.lg,
  },
});

export default styles;
