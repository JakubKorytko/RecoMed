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
  card: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
    marginBottom: Sizes.spacing.md,
  },
  meta: {
    ...Typography.body.md,
    marginBottom: Sizes.spacing.xs,
  },
  buttonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    padding: Sizes.spacing.md,
    minHeight: 72,
    marginBottom: Sizes.spacing.sm,
    textAlignVertical: 'top',
    ...Typography.body.md,
  },
});

export default styles;
