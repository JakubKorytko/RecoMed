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
    maxWidth: 560,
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
    borderBottomWidth: 1,
    paddingVertical: Sizes.spacing.sm,
  },
  event: {
    ...Typography.body.md,
    fontFamily: fonts.semibold,
  },
  meta: {
    ...Typography.body.sm,
  },
  close: {
    alignSelf: 'flex-end',
    paddingVertical: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
  },
  closeText: {
    ...Typography.label.md,
    fontFamily: fonts.bold,
  },
});

export default styles;
