import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  inputGroup: {
    marginBottom: Sizes.spacing.lg,
  },
  label: {
    ...Typography.label.lg,
    marginBottom: Sizes.spacing.sm,
  },
  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.md,
  },
  selectButtonText: {
    ...Typography.body.md,
  },
  specPicker: {
    borderRadius: Sizes.borderRadius.md,
    marginTop: Sizes.spacing.sm,
    borderWidth: 1,
    maxHeight: 200,
    overflow: 'hidden',
  },
  specOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.md,
    borderBottomWidth: 1,
  },
  specOptionText: {
    ...Typography.body.md,
  },
});

export default styles;
