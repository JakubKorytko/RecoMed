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
  wrapContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Sizes.spacing.lg,
    paddingVertical: Sizes.spacing.sm,
    gap: Sizes.spacing.sm,
  },
  wrapContainerCenter: {
    justifyContent: 'center',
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
