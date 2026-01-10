import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Sizes.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.default,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: Sizes.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Sizes.spacing.md,
  },
  content: {
    flex: 1,
  },
  label: {
    ...Typography.body.lg,
  },
  description: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
  value: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
    marginTop: 2,
  },
});

export default styles;
