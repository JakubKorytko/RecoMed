import { StyleSheet } from 'react-native';
import Typography from '@src/theme/typography';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  container: {
    marginBottom: Sizes.spacing.lg,
  },
  label: {
    ...Typography.label.lg,
    marginBottom: Sizes.spacing.sm,
  },
  required: {
    color: '#EF4444',
  },
  input: {
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.md,
    ...Typography.body.md,
    outlineWidth: 0,
    outlineStyle: 'solid',
    outlineColor: 'transparent',
  },
  secureInput: {
    paddingRight: Sizes.spacing.md + 40,
  },
  reveal: {
    position: 'absolute',
    right: Sizes.spacing.xs,
    top: 0,
    bottom: 0,
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: 'top',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Sizes.spacing.xs,
  },
  hint: {
    ...Typography.body.sm,
    flex: 1,
  },
  charCount: {
    ...Typography.body.sm,
    textAlign: 'right',
  },
});

export default styles;
