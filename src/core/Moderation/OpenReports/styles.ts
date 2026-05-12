import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import Colors from '@src/theme/colors';

const styles = StyleSheet.create({
  card: {
    gap: Sizes.spacing.sm,
  },
  cardMeta: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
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
    maxHeight: 320,
  },
  sectionListWide: {
    height: 420,
    maxHeight: 420,
  },
  cardTitle: {
    ...Typography.title.sm,
    color: Colors.text.primary,
  },
  emptyText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
  },
  roleButtonsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.xs,
  },
});

export default styles;
