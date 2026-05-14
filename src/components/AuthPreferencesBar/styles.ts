import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: 440,
    marginBottom: Sizes.spacing.md,
    gap: 10,
  },
  controlCard: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  controlLabel: {
    ...Typography.body.md,
    marginLeft: Sizes.spacing.sm,
  },
  controlValue: {
    ...Typography.body.sm,
    marginLeft: Sizes.spacing.sm,
    marginTop: 2,
  },
});

export default styles;
