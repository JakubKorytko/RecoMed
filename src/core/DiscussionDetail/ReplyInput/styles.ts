import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  wrapper: {
    borderTopWidth: 1,
    alignSelf: 'stretch',
    width: '100%',
  },
  replyingToBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Sizes.spacing.md,
    paddingTop: Sizes.spacing.sm,
    paddingBottom: Sizes.spacing.xs,
  },
  replyingToText: {
    ...Typography.label.sm,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: Sizes.spacing.md,
  },
  input: {
    flex: 1,
    ...Typography.body.md,
    borderRadius: Sizes.borderRadius.lg,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    maxHeight: 100,
    marginRight: Sizes.spacing.sm,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default styles;
