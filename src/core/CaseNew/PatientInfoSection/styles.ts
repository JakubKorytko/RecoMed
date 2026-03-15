import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  section: {
    marginBottom: Sizes.spacing.xl,
  },
  patientRow: {
    flexDirection: 'row',
    gap: Sizes.spacing.md,
  },
  ageInput: {
    width: 80,
  },
  input: {
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.md,
    ...Typography.body.md,
  },
  genderButtons: {
    flex: 1,
    flexDirection: 'row',
    gap: Sizes.spacing.sm,
  },
  genderButton: {
    flex: 1,
    paddingVertical: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  genderButtonText: {
    ...Typography.label.md,
  },
});

export default styles;
