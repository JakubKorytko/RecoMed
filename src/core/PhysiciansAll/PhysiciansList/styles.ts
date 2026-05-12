import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Sizes.spacing.lg,
  },
  containerWide: {
    paddingHorizontal: Sizes.spacing.xl,
  },
  list: {
    gap: Sizes.spacing.sm,
  },
  listWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.md,
  },
  cardWide: {
    width: '48%',
    minWidth: 320,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Sizes.spacing.xxl,
  },
  emptyText: {
    ...Typography.body.md,
    marginTop: Sizes.spacing.md,
  },
  placeholderContainerWide: {
    paddingHorizontal: Sizes.spacing.xl,
  },
  placeholderListWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});

export default styles;
