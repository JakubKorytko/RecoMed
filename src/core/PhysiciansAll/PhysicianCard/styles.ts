import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.lg,
    marginBottom: Sizes.spacing.sm,
    borderWidth: 1,
  },
  info: {
    flex: 1,
    marginLeft: Sizes.spacing.md,
  },
  name: {
    ...Typography.title.sm,
  },
  specialization: {
    ...Typography.label.md,
    marginTop: 2,
  },
  hospital: {
    ...Typography.body.sm,
    marginTop: 2,
  },
  stats: {
    alignItems: 'flex-end',
    gap: Sizes.spacing.sm,
  },
  reputationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 2,
    borderRadius: Sizes.borderRadius.full,
  },
  reputationText: {
    ...Typography.label.sm,
  },
});

export default styles;
