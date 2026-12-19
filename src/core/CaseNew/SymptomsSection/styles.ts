import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import {
  FORM_CONTROL_HEIGHT,
  singleLineTextInputStyle,
} from '@src/theme/textInputStyles';

const styles = StyleSheet.create({
  label: {
    ...Typography.label.lg,
    marginBottom: Sizes.spacing.sm,
  },
  required: {
    color: '#EF4444',
  },
  error: {
    ...Typography.body.sm,
    marginTop: Sizes.spacing.xs,
  },
  addSymptomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    marginTop: Sizes.spacing.md,
  },
  input: {
    height: FORM_CONTROL_HEIGHT,
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: 0,
    ...singleLineTextInputStyle('body.md'),
  },
  addSymptomInput: {
    flex: 1,
  },
  addButton: {
    width: FORM_CONTROL_HEIGHT,
    height: FORM_CONTROL_HEIGHT,
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  customSymptoms: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'flex-start',
    gap: Sizes.spacing.sm,
    marginTop: Sizes.spacing.md,
  },
  chip: {
    flexDirection: 'row',
    flexShrink: 0,
    alignItems: 'center',
    gap: Sizes.spacing.xs,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    borderWidth: 1,
    maxWidth: '100%',
  },
  chipText: {
    ...Typography.label.md,
  },
});

export default styles;
