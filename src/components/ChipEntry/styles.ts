import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import {
  FORM_CONTROL_HEIGHT,
  singleLineTextInputStyle,
} from '@src/theme/textInputStyles';

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    marginTop: Sizes.spacing.md,
  },
  input: {
    flex: 1,
    height: FORM_CONTROL_HEIGHT,
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: 0,
    ...singleLineTextInputStyle('body.md'),
  },
  addButton: {
    width: FORM_CONTROL_HEIGHT,
    height: FORM_CONTROL_HEIGHT,
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonDisabled: {
    opacity: 0.4,
  },
  items: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'flex-start',
    gap: Sizes.spacing.sm,
    marginTop: Sizes.spacing.md,
  },
  chipWrapper: {
    maxWidth: '100%',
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
