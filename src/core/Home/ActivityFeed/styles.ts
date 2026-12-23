import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: Sizes.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.md,
  },
  title: {
    ...Typography.label.sm,
    color: Colors.text.tertiary,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  seeAll: {
    ...Typography.label.md,
    color: Colors.primary[500],
  },
});

export default styles;
