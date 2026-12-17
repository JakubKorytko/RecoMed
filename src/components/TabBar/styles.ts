import { StyleSheet } from 'react-native';
import Typography from '@src/theme/typography';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: Sizes.spacing.lg,
    paddingVertical: Sizes.spacing.sm,
    gap: Sizes.spacing.sm,
  },
  listContainer: {
    gap: 2,
    paddingVertical: Sizes.spacing.sm,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.md,
  },
  listLabel: {
    ...Typography.label.lg,
    lineHeight: 18,
  },
  listCount: {
    ...Typography.label.md,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.lg,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    borderWidth: 1,
  },
  label: {
    ...Typography.label.md,
  },
  countBadge: {
    marginLeft: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 2,
    borderRadius: Sizes.borderRadius.full,
    minWidth: 20,
    alignItems: 'center',
  },
  countText: {
    ...Typography.label.sm,
  },
});

export default styles;
