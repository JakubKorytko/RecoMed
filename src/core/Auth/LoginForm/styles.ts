import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  card: {
    width: '100%',
    maxWidth: 440,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.xl,
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: Sizes.borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: Sizes.spacing.sm,
  },
  brand: {
    ...Typography.headline.md,
    textAlign: 'center',
  },
  subtitle: {
    ...Typography.body.md,
    textAlign: 'center',
    marginBottom: Sizes.spacing.xl,
  },
  input: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.md,
  },
  inlineError: {
    ...Typography.body.sm,
    marginTop: -Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  formError: {
    ...Typography.body.sm,
    marginBottom: Sizes.spacing.md,
  },
  button: {
    borderRadius: Sizes.borderRadius.md,
    paddingVertical: Sizes.spacing.md,
    alignItems: 'center',
    marginBottom: Sizes.spacing.md,
  },
  buttonText: {
    ...Typography.label.lg,
    color: '#FFFFFF',
  },
  link: {
    ...Typography.body.md,
    textAlign: 'center',
  },
  secondaryLinkButton: {
    marginTop: Sizes.spacing.sm,
  },
});

export default styles;
