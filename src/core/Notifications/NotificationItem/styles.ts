import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: Sizes.spacing.lg,
    borderLeftWidth: 3,
    borderLeftColor: 'transparent',
    backgroundColor: Colors.background.primary,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Sizes.spacing.md,
  },
  content: {
    flex: 1,
  },
  title: {
    ...Typography.title.sm,
    color: Colors.text.primary,
    marginBottom: 4,
  },
  unreadTitle: {
    fontFamily: fonts.bold,
  },
  body: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    marginBottom: Sizes.spacing.xs,
  },
  time: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary[500],
    marginLeft: Sizes.spacing.sm,
    marginTop: 6,
  },
});

export default styles;
