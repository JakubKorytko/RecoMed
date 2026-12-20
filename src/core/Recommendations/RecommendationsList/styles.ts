import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  sectionList: {
    maxHeight: 420,
  },
  sectionTitle: {
    ...Typography.eyebrow,
    marginBottom: Sizes.spacing.sm,
  },
  section: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
    marginBottom: Sizes.spacing.md,
  },
  meta: {
    ...Typography.body.md,
    marginBottom: Sizes.spacing.xs,
  },
});

export default styles;
