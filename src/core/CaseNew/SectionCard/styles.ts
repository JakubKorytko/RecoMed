import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  card: {
    marginBottom: Sizes.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Sizes.spacing.lg,
  },
  title: {
    marginBottom: 0,
  },
  optional: {
    ...Typography.body.sm,
  },
});

export default styles;
