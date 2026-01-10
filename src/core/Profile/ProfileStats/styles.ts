import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: Colors.background.secondary,
    marginHorizontal: Sizes.spacing.lg,
    paddingVertical: Sizes.spacing.lg,
    borderRadius: Sizes.borderRadius.lg,
    marginBottom: Sizes.spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border.default,
  },
  item: {
    alignItems: 'center',
  },
  value: {
    ...Typography.headline.sm,
    color: Colors.text.primary,
  },
  label: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 36,
    backgroundColor: Colors.border.default,
  },
  reputationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});

export default styles;
