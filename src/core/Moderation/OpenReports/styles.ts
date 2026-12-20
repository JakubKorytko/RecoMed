import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import Colors from '@src/theme/colors';

const styles = StyleSheet.create({
  card: {
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.md,
  },
  cardMeta: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
  },
  facts: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    padding: Sizes.spacing.md,
    gap: Sizes.spacing.xs,
    marginBottom: Sizes.spacing.sm,
  },
  snapshot: {
    ...Typography.body.md,
    borderLeftWidth: 3,
    borderRadius: Sizes.borderRadius.sm,
    padding: Sizes.spacing.sm,
    marginVertical: Sizes.spacing.xs,
  },
  actionRow: {
    flexDirection: 'row',
    gap: Sizes.spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
  },
  sectionTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
    marginTop: Sizes.spacing.sm,
  },
  sectionTitleWide: {
    marginTop: 0,
  },
  sectionList: {
    maxHeight: 520,
  },
  sectionListWide: {
    height: 600,
    maxHeight: 600,
  },
  cardTitle: {
    ...Typography.title.sm,
    color: Colors.text.primary,
  },
  emptyText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
  },
  banBlock: {
    gap: Sizes.spacing.xs,
  },
  roleButtonsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.xs,
  },
});

export default styles;
