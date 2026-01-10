import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  card: {
    marginBottom: Sizes.spacing.md,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  title: {
    ...Typography.title.md,
  },
  text: {
    ...Typography.body.lg,
  },
});

export default styles;
