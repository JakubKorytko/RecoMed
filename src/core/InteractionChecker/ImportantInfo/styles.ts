import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: {
    borderRadius: Sizes.borderRadius.lg,
    borderWidth: 1,
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    paddingBottom: Sizes.spacing.md,
  },
  heading: {
    ...Typography.title.sm,
  },
  row: {
    borderTopWidth: 1,
    paddingVertical: Sizes.spacing.md,
    gap: Sizes.spacing.xs,
  },
  title: {
    ...Typography.label.md,
  },
  message: {
    ...Typography.body.md,
  },
});

export default styles;
