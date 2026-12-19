import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import { FORM_CONTROL_HEIGHT } from '@src/theme/textInputStyles';

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Sizes.spacing.md,
  },
  age: {
    width: 140,
  },
  gender: {
    flex: 1,
  },
  label: {
    ...Typography.label.lg,
    marginBottom: Sizes.spacing.sm,
  },
  segments: {
    flexDirection: 'row',
    height: FORM_CONTROL_HEIGHT,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    overflow: 'hidden',
  },
  segment: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentText: {
    ...Typography.label.md,
  },
});

export default styles;
