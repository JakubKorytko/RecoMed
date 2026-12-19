import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.md,
    paddingHorizontal: Sizes.spacing.md,
    marginBottom: Sizes.spacing.lg,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
  },
  rowTransition: {
    transitionProperty: ['borderColor', 'backgroundColor'],
    transitionDuration: 220,
  },
  textTransition: {
    transitionProperty: ['color'],
    transitionDuration: 220,
  },
  textBlock: {
    flex: 1,
  },
  title: {
    ...Typography.eyebrow,
  },
  message: {
    ...Typography.body.sm,
  },
});

export default styles;
