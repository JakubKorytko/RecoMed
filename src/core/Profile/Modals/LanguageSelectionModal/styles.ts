import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import withAlpha from '@src/theme/withAlpha';

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: Colors.background.secondary,
    borderRadius: Sizes.borderRadius.xl,
    width: '85%',
    maxWidth: 340,
    padding: Sizes.spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border.default,
  },
  modalTitle: {
    ...Typography.title.lg,
    color: Colors.text.primary,
    textAlign: 'center',
    marginBottom: Sizes.spacing.lg,
  },
  languageOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Sizes.spacing.md,
    paddingHorizontal: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
    marginBottom: Sizes.spacing.xs,
  },
  languageOptionSelected: {
    backgroundColor: withAlpha(Colors.primary[500], 'soft'),
  },
  languageText: {
    ...Typography.body.lg,
    color: Colors.text.secondary,
  },
  languageTextSelected: {
    color: Colors.primary[500],
    fontFamily: fonts.semibold,
  },
  modalCancel: {
    marginTop: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border.default,
  },
  modalCancelText: {
    ...Typography.label.lg,
    color: Colors.text.tertiary,
    textAlign: 'center',
  },
});

export default styles;
