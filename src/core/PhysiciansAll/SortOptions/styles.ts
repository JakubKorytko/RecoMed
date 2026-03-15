import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.lg,
    gap: Sizes.spacing.md,
  },
  label: {
    ...Typography.label.md,
  },
  options: {
    flexDirection: 'row',
    gap: Sizes.spacing.sm,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.xs,
    borderRadius: Sizes.borderRadius.sm,
  },
  text: {
    ...Typography.label.sm,
  },
});

export default styles;
