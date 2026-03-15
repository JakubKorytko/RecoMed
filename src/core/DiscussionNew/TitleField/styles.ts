import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  section: {
    marginBottom: Sizes.spacing.xl,
  },
  label: {
    ...Typography.label.lg,
    marginBottom: Sizes.spacing.xs,
  },
  hint: {
    ...Typography.body.sm,
    marginBottom: Sizes.spacing.md,
  },
  input: {
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.md,
    ...Typography.body.md,
  },
  charCount: {
    ...Typography.body.sm,
    textAlign: 'right',
    marginTop: Sizes.spacing.xs,
  },
});

export default styles;
