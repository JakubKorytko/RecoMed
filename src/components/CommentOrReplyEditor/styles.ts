import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  editView: {
    marginTop: Sizes.spacing.sm,
    paddingTop: Sizes.spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: Sizes.spacing.sm,
  },
  label: {
    ...Typography.label.sm,
  },
  inputField: {
    ...Typography.body.md,
    borderRadius: Sizes.borderRadius.lg,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    minHeight: 72,
    maxHeight: 160,
    textAlignVertical: 'top',
  },
  errorText: {
    ...Typography.body.sm,
  },
  buttonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
  },
});

export default styles;
