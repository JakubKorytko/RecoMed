import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: {
    gap: Sizes.spacing.sm,
  },
  list: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    overflow: 'hidden',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  searchHitArea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.md,
    flex: 1,
  },
  text: {
    ...Typography.body.md,
    flex: 1,
  },
  deleteButton: {
    paddingVertical: Sizes.spacing.xs,
    paddingHorizontal: Sizes.spacing.xs,
    borderRadius: Sizes.borderRadius.md,
  },
  clearButton: {
    alignSelf: 'flex-end',
    paddingVertical: Sizes.spacing.xs,
    paddingHorizontal: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.md,
  },
  clearButtonText: {
    ...Typography.body.md,
    fontFamily: fonts.semibold,
  },
  stateText: {
    ...Typography.body.md,
  },
  retryButton: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    paddingVertical: Sizes.spacing.xs,
    paddingHorizontal: Sizes.spacing.md,
    alignSelf: 'flex-start',
  },
  retryButtonText: {
    ...Typography.body.md,
    fontFamily: fonts.semibold,
  },
});

export default styles;
