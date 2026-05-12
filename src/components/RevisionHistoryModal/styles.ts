import { StyleSheet } from 'react-native';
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
  },
  containerWide: {
    width: '100%',
    maxWidth: 760,
    maxHeight: '90%',
    alignSelf: 'center',
  },
  title: {
    ...Typography.title.lg,
    marginBottom: Sizes.spacing.md,
  },
  scroll: {
    flexGrow: 0,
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
    fontWeight: '700',
  },
});

export default styles;
