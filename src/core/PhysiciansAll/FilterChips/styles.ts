import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: Sizes.spacing.lg,
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.md,
  },
  wrapWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.sm,
  },
  chip: {
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    borderWidth: 1,
  },
  chipText: {
    ...Typography.label.md,
  },
});

export default styles;
