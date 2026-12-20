import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  list: {
    padding: Sizes.spacing.lg,
    gap: Sizes.spacing.sm,
  },
  listWide: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.md,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
  },
  rowText: { flex: 1, minWidth: 0, gap: 2 },
  rowTitle: { ...Typography.title.sm },
  rowMeta: { ...Typography.body.sm },
});

export default styles;
