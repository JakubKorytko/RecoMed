import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.lg,
    padding: 0,
    overflow: 'hidden',
  },
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Sizes.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.default,
    gap: Sizes.spacing.md,
  },
  linkText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    flex: 1,
  },
});

export default styles;
