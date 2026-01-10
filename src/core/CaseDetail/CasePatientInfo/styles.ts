import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  card: {
    marginBottom: Sizes.spacing.md,
  },
  sectionTitle: {
    ...Typography.title.md,
    marginBottom: Sizes.spacing.md,
  },
  grid: {
    flexDirection: 'row',
    gap: Sizes.spacing.lg,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
  },
  label: {
    ...Typography.body.sm,
    marginTop: Sizes.spacing.xs,
  },
  value: {
    ...Typography.title.sm,
    marginTop: 2,
  },
});

export default styles;
