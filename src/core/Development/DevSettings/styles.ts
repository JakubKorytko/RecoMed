import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  section: {
    marginBottom: Sizes.spacing.lg,
    paddingHorizontal: Sizes.spacing.lg,
  },
  sectionTitle: {
    ...Typography.label.lg,
    color: Colors.text.tertiary,
    marginBottom: Sizes.spacing.sm,
    marginLeft: Sizes.spacing.sm,
  },
  card: {
    padding: 0,
    overflow: 'hidden',
  },
});

export default styles;
