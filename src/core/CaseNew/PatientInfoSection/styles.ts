import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import {
  FORM_CONTROL_HEIGHT,
  singleLineTextInputStyle,
} from '@src/theme/textInputStyles';

const styles = StyleSheet.create({
  section: {
    marginBottom: Sizes.spacing.xl,
  },
  patientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.md,
  },
  ageInput: {
    width: 80,
  },
  input: {
    height: FORM_CONTROL_HEIGHT,
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: 0,
    ...singleLineTextInputStyle('body.md'),
  },
  genderButtons: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
  },
  genderButton: {
    flex: 1,
    minHeight: FORM_CONTROL_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 0,
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  genderButtonText: {
    ...Typography.label.md,
  },
});

export default styles;
