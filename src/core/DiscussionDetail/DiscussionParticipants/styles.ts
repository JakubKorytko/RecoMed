import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  section: {
    marginBottom: Sizes.spacing.lg,
  },
  title: {
    ...Typography.title.md,
    marginBottom: Sizes.spacing.md,
  },
  scroll: {
    gap: Sizes.spacing.md,
  },
  item: {
    alignItems: 'center',
    width: 64,
  },
  name: {
    ...Typography.body.sm,
    marginTop: Sizes.spacing.xs,
    textAlign: 'center',
  },
});

export default styles;
