import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.md,
  },
  card: {
    width: '47%',
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
  },
  title: {
    ...Typography.label.md,
    marginTop: Sizes.spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    ...Typography.body.sm,
    marginTop: 4,
    textAlign: 'center',
  },
});

export default styles;
