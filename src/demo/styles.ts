import { StyleSheet } from 'react-native';
import Typography from '@src/theme/typography';
import fonts from '@src/theme/fonts';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Sizes.spacing.lg,
  },
  dialog: {
    width: '100%',
    maxWidth: 440,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.xl,
    gap: Sizes.spacing.lg,
  },
  title: {
    ...Typography.headline.md,
    textAlign: 'center',
  },
  text: {
    ...Typography.body.md,
    textAlign: 'center',
  },
  group: {
    width: '100%',
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.lg,
  },
  panel: {
    marginBottom: Sizes.spacing.lg,
    paddingHorizontal: Sizes.spacing.lg,
  },
  panelTitle: {
    ...Typography.eyebrow,
    marginBottom: Sizes.spacing.sm,
    marginLeft: Sizes.spacing.sm,
  },
  panelCard: {
    padding: 0,
    overflow: 'hidden',
  },
  disabled: {
    opacity: 0.5,
  },
  button: {
    borderRadius: Sizes.borderRadius.lg,
    paddingVertical: Sizes.spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
  },
  buttonText: {
    ...Typography.body.md,
    fontFamily: fonts.semibold,
  },
  outlineButton: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    paddingVertical: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.lg,
  },
  outlineText: {
    ...Typography.body.md,
    fontFamily: fonts.semibold,
  },
  input: {
    ...Typography.body.md,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.lg,
  },
  code: {
    ...Typography.headline.md,
    textAlign: 'center',
    letterSpacing: 1,
    // A long press would otherwise stop at the dashes.
    userSelect: 'all',
  },
  codeBox: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    paddingVertical: Sizes.spacing.lg,
    paddingHorizontal: Sizes.spacing.md,
  },
  gateCard: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.xl,
    gap: Sizes.spacing.lg,
  },
});

export default styles;
