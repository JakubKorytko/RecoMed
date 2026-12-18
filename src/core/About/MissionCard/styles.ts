import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';
import withAlpha from '@src/theme/withAlpha';

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.lg,
    backgroundColor: withAlpha(Colors.primary[500], 'subtle'),
    borderColor: withAlpha(Colors.primary[500], 'strong'),
    borderWidth: 1,
  },
  title: {
    ...Typography.title.md,
    color: Colors.primary[400],
    marginBottom: Sizes.spacing.sm,
  },
  text: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 24,
  },
});

export default styles;
