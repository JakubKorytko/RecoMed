import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.lg,
    paddingVertical: Sizes.spacing.sm,
  },
  chip: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    paddingVertical: Sizes.spacing.xs,
    paddingHorizontal: Sizes.spacing.sm,
  },
  text: {
    ...Typography.body.sm,
  },
});

export default styles;
