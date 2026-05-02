import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  sectionList: {
    maxHeight: 420,
  },
  sectionTitle: {
    ...Typography.title.lg,
    marginBottom: Sizes.spacing.sm,
  },
  section: {
    marginBottom: Sizes.spacing.lg,
  },
  meta: {
    ...Typography.body.md,
    marginBottom: Sizes.spacing.xs,
  },
});

export default styles;
