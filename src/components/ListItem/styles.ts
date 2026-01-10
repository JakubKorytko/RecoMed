import { StyleSheet } from 'react-native';
import Typography from '@src/theme/typography';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Sizes.spacing.md,
    borderBottomWidth: 1,
  },
  iconContainer: {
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
  title: {
    ...Typography.title.sm,
  },
  subtitle: {
    ...Typography.body.sm,
    marginTop: 2,
  },
});

export default styles;
