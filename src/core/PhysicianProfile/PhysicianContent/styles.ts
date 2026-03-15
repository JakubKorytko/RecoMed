import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  contentSection: {
    paddingHorizontal: Sizes.spacing.lg,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Sizes.spacing.xxxl,
  },
  emptyText: {
    ...Typography.body.md,
    marginTop: Sizes.spacing.md,
  },
});

export default styles;
