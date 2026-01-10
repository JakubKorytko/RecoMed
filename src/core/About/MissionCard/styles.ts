import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.lg,
    backgroundColor: Colors.primary[500] + '10',
    borderColor: Colors.primary[500] + '30',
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
