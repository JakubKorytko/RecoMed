import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: 440,
    marginBottom: Sizes.spacing.md,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.sm,
  },
  controlCard: {
    flexGrow: 1,
    flexBasis: 180,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minWidth: 0,
    marginRight: Sizes.spacing.sm,
  },
  controlLabel: {
    ...Typography.body.md,
    marginLeft: Sizes.spacing.sm,
    flexShrink: 1,
  },
  controlValue: {
    ...Typography.body.sm,
    marginLeft: Sizes.spacing.sm,
    marginTop: 2,
  },
});

export default styles;
