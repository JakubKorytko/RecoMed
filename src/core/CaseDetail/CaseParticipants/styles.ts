import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.xs,
  },
  rowText: {
    flex: 1,
  },
  role: {
    ...Typography.body.sm,
  },
  name: {
    ...Typography.body.md,
    fontFamily: fonts.semibold,
  },
  change: {
    paddingVertical: Sizes.spacing.xs,
    paddingHorizontal: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.md,
  },
  changeText: {
    ...Typography.label.md,
  },
});

export default styles;
