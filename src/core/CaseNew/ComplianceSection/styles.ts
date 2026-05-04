import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  section: {
    marginBottom: Sizes.spacing.xl,
  },
  card: {
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.md,
    marginBottom: Sizes.spacing.md,
    borderBottomWidth: 1,
  },
  rowLast: {
    marginBottom: 0,
    paddingBottom: 0,
    borderBottomWidth: 0,
  },
  textBlock: {
    flex: 1,
  },
  label: {
    ...Typography.label.md,
    marginBottom: Sizes.spacing.xs,
  },
  description: {
    ...Typography.body.sm,
  },
});

export default styles;
