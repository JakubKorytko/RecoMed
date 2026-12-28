import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  keyboardRoot: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    padding: Sizes.spacing.lg,
  },
  overlayWide: {
    alignItems: 'center',
  },
  container: {
    borderRadius: Sizes.borderRadius.lg,
    borderWidth: 1,
    padding: Sizes.spacing.lg,
    maxHeight: '90%',
  },
  containerWide: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
  },
  body: { flexShrink: 1, minHeight: 0 },
  bodyScroll: { flexGrow: 0, flexShrink: 1 },
  title: {
    ...Typography.title.md,
    marginBottom: Sizes.spacing.xs,
  },
  subtitle: {
    ...Typography.body.sm,
    marginBottom: Sizes.spacing.md,
  },
  reasonList: {
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.md,
  },
  reasonButton: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
  },
  reasonText: {
    ...Typography.body.md,
  },
  input: {
    minHeight: 84,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    padding: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.md,
    ...Typography.body.sm,
    textAlignVertical: 'top',
  },
  actions: {
    flexDirection: 'row',
    gap: Sizes.spacing.sm,
  },
  actionButton: {
    flex: 1,
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Sizes.spacing.sm,
  },
  actionText: {
    ...Typography.label.md,
  },
});

export default styles;
