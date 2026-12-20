import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  content: {
    padding: Sizes.spacing.lg,
    gap: Sizes.spacing.lg,
  },
  contentWide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '100%',
    maxWidth: 1180,
    alignSelf: 'center',
  },
  stage: { flex: 1, minWidth: 0, gap: Sizes.spacing.sm },
  stageTitle: { ...Typography.title.md },
  stageDescription: { ...Typography.body.md },
  list: { gap: Sizes.spacing.sm },
  listWide: { width: 320 },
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
  rowDescription: { ...Typography.body.sm },
});

export default styles;
