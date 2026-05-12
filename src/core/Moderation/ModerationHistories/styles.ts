import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import Colors from '@src/theme/colors';

const styles = StyleSheet.create({
  gridWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    gap: Sizes.spacing.xl,
  },
  stackCompact: {
    gap: Sizes.spacing.xl,
  },
  columnWide: {
    flex: 1,
    minWidth: 320,
    gap: Sizes.spacing.sm,
  },
  columnCompact: {
    width: '100%',
    gap: Sizes.spacing.sm,
  },
  sectionTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
    marginTop: Sizes.spacing.sm,
  },
  sectionList: {
    maxHeight: 360,
  },
  card: {
    gap: Sizes.spacing.sm,
  },
  cardTitle: {
    ...Typography.title.sm,
    color: Colors.text.primary,
  },
  cardMeta: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
  },
  emptyText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
  },
});

export default styles;
