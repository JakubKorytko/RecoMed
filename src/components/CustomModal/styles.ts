import { StyleSheet, Dimensions } from 'react-native';
import fonts from '@src/theme/fonts';
import Typography from '@src/theme/typography';
import Sizes from '@src/theme/sizes';

const { width } = Dimensions.get('window');
const modalWidth = Math.min(width - 48, 400);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Sizes.spacing.lg,
  },
  // A long press opens a menu under the finger, which must not select its title.
  menu: {
    userSelect: 'none',
  },
  modalContainer: {
    width: modalWidth,
    maxHeight: '80%',
    borderRadius: Sizes.borderRadius.xl,
    padding: Sizes.spacing.xl,
    borderWidth: 1,
    boxShadow: '0px 10px 20px rgba(0,0,0,0.25)',
    elevation: 10,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: Sizes.spacing.lg,
  },
  title: {
    ...Typography.title.lg,
    textAlign: 'center',
    marginBottom: Sizes.spacing.sm,
  },
  titleOnly: {
    marginBottom: Sizes.spacing.lg,
  },
  messageScroll: {
    maxHeight: 200,
    marginBottom: Sizes.spacing.lg,
  },
  message: {
    ...Typography.body.md,
    textAlign: 'center',
    lineHeight: 22,
  },
  buttonContainer: {
    gap: Sizes.spacing.sm,
  },
  button: {
    paddingVertical: Sizes.spacing.md,
    paddingHorizontal: Sizes.spacing.lg,
    borderRadius: Sizes.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    ...Typography.label.lg,
    fontFamily: fonts.semibold,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.md,
    marginBottom: Sizes.spacing.md,
    borderBottomWidth: 1,
  },
  textBlock: {
    flex: 1,
  },
  label: {
    ...Typography.label.md,
    marginBottom: Sizes.spacing.xs,
  },
  description: {
    ...Typography.body.sm,
  },
});

export default styles;
