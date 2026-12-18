import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  editButton: {
    padding: 6,
    margin: -6,
    borderRadius: 14,
  },
  card: {
    marginHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Sizes.spacing.sm,
  },
  title: {
    ...Typography.title.md,
    color: Colors.text.primary,
  },
  text: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 22,
  },
});

export default styles;
