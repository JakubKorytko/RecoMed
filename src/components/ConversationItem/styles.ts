import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Typography from '@src/theme/typography';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: Sizes.spacing.lg,
    borderBottomWidth: 1,
  },
  activeContainer: {
    borderLeftWidth: 3,
  },
  content: {
    flex: 1,
    marginLeft: Sizes.spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    ...Typography.title.sm,
  },
  unreadName: {
    fontFamily: fonts.bold,
  },
  time: {
    ...Typography.body.sm,
  },
  messageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  message: {
    ...Typography.body.md,
    flex: 1,
    marginRight: Sizes.spacing.sm,
  },
  role: {
    ...Typography.body.sm,
  },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.xs,
  },
  unreadCount: {
    ...Typography.label.sm,
    color: '#FFFFFF',
    fontFamily: fonts.bold,
  },
});

export default styles;
