import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Sizes.spacing.lg,
  },
  container: {
    width: '100%',
    maxWidth: 480,
    maxHeight: '85%',
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.lg,
    gap: Sizes.spacing.md,
  },
  title: {
    ...Typography.title.lg,
  },
  list: {
    flexShrink: 1,
    minHeight: 0,
    maxHeight: 360,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    padding: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.md,
  },
  rowText: {
    flex: 1,
  },
  name: {
    ...Typography.body.md,
    fontFamily: fonts.semibold,
  },
  meta: {
    ...Typography.body.sm,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: Sizes.spacing.md,
  },
  action: {
    paddingVertical: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
  },
  actionText: {
    ...Typography.label.md,
    fontFamily: fonts.bold,
  },
});

export default styles;
