import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  section: {
    marginBottom: Sizes.spacing.lg,
  },
  drugs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    maxWidth: '100%',
    minWidth: 0,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    borderWidth: 1,
  },
  chipIcon: {
    flexShrink: 0,
  },
  name: {
    ...Typography.label.md,
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
  },
  removeButton: {
    flexShrink: 0,
    marginLeft: Sizes.spacing.xs,
  },
});

export default styles;
