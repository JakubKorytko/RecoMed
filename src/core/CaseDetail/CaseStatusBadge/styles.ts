import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.md,
  },
  badge: {
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 4,
    borderRadius: Sizes.borderRadius.sm,
  },
  text: {
    ...Typography.label.sm,
    fontWeight: '600',
  },
});

export default styles;
