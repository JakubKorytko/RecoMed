import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  section: {
    marginBottom: Sizes.spacing.lg,
  },
  searchLoading: {
    paddingVertical: Sizes.spacing.lg,
  },
  resultsCard: {
    marginTop: Sizes.spacing.md,
    padding: 0,
    overflow: 'hidden',
  },
  categoryFilterBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    marginTop: Sizes.spacing.sm,
  },
  categoryFilterText: {
    ...Typography.label.md,
  },
  browseSection: {
    marginTop: Sizes.spacing.lg,
  },
  browseSectionTitle: {
    ...Typography.label.md,
    marginBottom: Sizes.spacing.md,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.sm,
  },
  categoryCard: {
    flexGrow: 1,
    flexBasis: '30%',
    borderWidth: 1,
    alignItems: 'center',
    paddingVertical: Sizes.spacing.md,
    paddingHorizontal: Sizes.spacing.xs,
    borderRadius: Sizes.borderRadius.lg,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Sizes.spacing.xs,
  },
  categoryLabel: {
    ...Typography.label.sm,
    textAlign: 'center',
  },
});

export default styles;
