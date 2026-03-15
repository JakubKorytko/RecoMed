import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  tipsCard: {
    marginBottom: Sizes.spacing.xl,
    borderWidth: 1,
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  tipsTitle: {
    ...Typography.title.sm,
  },
  tipsList: {
    gap: Sizes.spacing.xs,
  },
  tipItem: {
    ...Typography.body.sm,
  },
});

export default styles;
