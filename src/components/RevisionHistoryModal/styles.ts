import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    padding: Sizes.spacing.lg,
  },
  overlayWide: {
    alignItems: 'center',
  },
  container: {
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.lg,
    borderWidth: 1,
    maxHeight: '85%',
    flexDirection: 'column',
  },
  containerWide: {
    width: '100%',
    maxWidth: 760,
    maxHeight: '90%',
    alignSelf: 'center',
  },
  title: {
    ...Typography.title.lg,
    flexShrink: 0,
    marginBottom: Sizes.spacing.md,
  },
  scroll: {
    flexGrow: 1,
    flexShrink: 1,
    minHeight: 0,
    maxHeight: 360,
  },
  card: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    padding: Sizes.spacing.md,
    marginBottom: Sizes.spacing.md,
  },
  meta: {
    ...Typography.body.sm,
    marginBottom: Sizes.spacing.xs,
  },
  label: {
    ...Typography.label.md,
    marginTop: Sizes.spacing.xs,
  },
  value: {
    ...Typography.body.md,
  },
  actions: {
    flexShrink: 0,
    marginTop: Sizes.spacing.sm,
  },
  actionButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Sizes.borderRadius.md,
    paddingVertical: Sizes.spacing.sm,
  },
  actionText: {
    ...Typography.label.md,
    fontFamily: fonts.bold,
  },
});

export default styles;
