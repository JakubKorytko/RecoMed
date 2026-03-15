import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  section: {
    marginBottom: Sizes.spacing.xl,
  },
  label: {
    ...Typography.label.lg,
    marginBottom: Sizes.spacing.xs,
  },
  hint: {
    ...Typography.body.sm,
    marginBottom: Sizes.spacing.md,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.sm,
  },
  chip: {
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    borderWidth: 1,
  },
  chipText: {
    ...Typography.label.md,
  },
  addTagRow: {
    flexDirection: 'row',
    gap: Sizes.spacing.sm,
    marginTop: Sizes.spacing.md,
  },
  addTagInput: {
    flex: 1,
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.md,
    ...Typography.body.md,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: Sizes.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginTop: Sizes.spacing.md,
    gap: Sizes.spacing.sm,
  },
  selectedTagsLabel: {
    ...Typography.body.sm,
  },
  selectedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 4,
    borderRadius: Sizes.borderRadius.sm,
  },
  selectedTagText: {
    ...Typography.label.sm,
  },
});

export default styles;
