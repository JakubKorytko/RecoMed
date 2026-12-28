import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  dateContainer: {
    alignItems: 'center',
    marginVertical: Sizes.spacing.md,
  },
  dateText: {
    ...Typography.label.sm,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.xs,
    borderRadius: Sizes.borderRadius.full,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: Sizes.spacing.sm,
    maxWidth: '80%',
  },
  ownMessageContainer: {
    alignSelf: 'flex-end',
  },
  otherMessageContainer: {
    alignSelf: 'flex-start',
  },
  messageBubble: {
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.lg,
    maxWidth: '100%',
    // Only a long press does anything, so a click must not be offered.
    cursor: 'auto',
  },
  selectable: {
    userSelect: 'text',
  },
  heldForMenu: {
    userSelect: 'none',
  },
  ownMessageBubble: {
    borderWidth: 1,
    borderBottomRightRadius: Sizes.borderRadius.sm,
  },
  otherMessageBubble: {
    borderBottomLeftRadius: Sizes.borderRadius.sm,
    marginLeft: Sizes.spacing.sm,
  },
  messageText: {
    ...Typography.body.md,
    lineHeight: 20,
  },
  messageFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  messageTime: {
    ...Typography.body.sm,
    fontSize: 10,
  },
  statusIcon: {
    marginLeft: 4,
  },
  menuButton: {
    alignSelf: 'center',
    marginLeft: Sizes.spacing.xs,
    padding: Sizes.spacing.xs,
  },
  avatarSpacer: {
    width: 32,
  },
});

export default styles;
