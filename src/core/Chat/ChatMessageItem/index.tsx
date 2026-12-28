import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Platform, Share, Text, TouchableOpacity, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Avatar from '@components/Avatar';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { formatDateAndTime } from '@src/utils/formatters';
import withAlpha from '@src/theme/withAlpha';
import Interactive from '@components/Interactive';
import ChatMessageAttachments from '#app/Chat/ChatMessageAttachments';
import styles from './styles';
import type { ChatMessageItemProps, MessageStatusIconName } from './types';
import type { AnimatedViewStyle } from '@src/theme/animations';

function bubbleIn(fromX: number): AnimatedViewStyle {
  return {
    animationName: {
      from: { opacity: 0, transform: [{ translateX: fromX }, { scale: 0.94 }] },
      to: { opacity: 1, transform: [{ translateX: 0 }, { scale: 1 }] },
    },
    animationDuration: '280ms',
    animationTimingFunction: 'ease-out',
  };
}

const BUBBLE_IN_OWN = bubbleIn(28);
const BUBBLE_IN_OTHER = bubbleIn(-28);

function ChatMessageItem({
  item,
  isOwn,
  showDate,
  showAvatar = true,
  otherUser,
  onReport,
  invertCellVerticalOrder = false,
  animateIn = false,
}: ChatMessageItemProps) {
  const { colors } = useTheme();
  const { content, locale } = useContent();
  const { showModal } = useModal();
  const { isWide } = useResponsiveLayout();
  const [hovered, setHovered] = useState(false);
  const showMenuButton = isWide && !isOwn && Boolean(onReport);

  const text = item.content;
  // The browser selects own text natively, the native app cannot without a menu.
  const hasMenu = isOwn
    ? Platform.OS !== 'web' && Boolean(text)
    : Boolean(onReport);
  // Under a held finger the selection would fight the menu.
  const heldForMenu = !isWide && !isOwn && hasMenu;

  const copyAction = () => {
    if (!text) return [];
    if (Platform.OS === 'web') {
      return [
        {
          text: content('chat.copyMessage'),
          onPress: () => void navigator.clipboard.writeText(text),
        },
      ];
    }
    // The system sheet offers Copy, so no clipboard module is needed.
    return [
      {
        text: content('chat.shareMessage'),
        onPress: () => void Share.share({ message: text }),
      },
    ];
  };

  const openMessageMenu = () => {
    if (!hasMenu) return;
    showModal({
      title: content('cases.moreActions'),
      buttons: [
        ...copyAction(),
        ...(!isOwn && onReport
          ? [
              {
                text: content('discussions.report'),
                onPress: () => onReport(item.id, item.senderId),
              },
            ]
          : []),
        { text: content('common.cancel'), style: 'cancel' },
      ],
    });
  };

  const dateNode = showDate ? (
    <View style={styles.dateContainer}>
      <Text
        style={[
          styles.dateText,
          {
            color: colors.text.tertiary,
            backgroundColor: colors.background.secondary,
          },
        ]}
      >
        {formatDateAndTime(item.createdAt, 'createdAtDate', locale)}
      </Text>
    </View>
  ) : null;

  // A hoverable parent would lose the hover to the menu button inside it.
  const messageNode = (
    <View
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      style={[
        styles.messageContainer,
        isOwn ? styles.ownMessageContainer : styles.otherMessageContainer,
      ]}
    >
      {!isOwn && showAvatar ? (
        <Avatar name={otherUser.name} uri={otherUser.avatar} size="sm" />
      ) : null}
      {!isOwn && !showAvatar ? <View style={styles.avatarSpacer} /> : null}
      <TouchableOpacity
        activeOpacity={1}
        onLongPress={openMessageMenu}
        style={[
          styles.messageBubble,
          heldForMenu ? styles.heldForMenu : styles.selectable,
          isOwn
            ? [
                styles.ownMessageBubble,
                {
                  backgroundColor: withAlpha(colors.primary[500], 'medium'),
                  borderColor: withAlpha(colors.primary[500], 'intense'),
                },
              ]
            : [
                styles.otherMessageBubble,
                { backgroundColor: colors.background.secondary },
              ],
        ]}
      >
        {item.attachments?.length ? (
          <ChatMessageAttachments attachments={item.attachments} />
        ) : null}
        {item.content ? (
          <Text style={[styles.messageText, { color: colors.text.primary }]}>
            {item.content}
          </Text>
        ) : null}
        <View style={styles.messageFooter}>
          <Text style={[styles.messageTime, { color: colors.text.tertiary }]}>
            {formatDateAndTime(item.createdAt, 'time', locale)}
          </Text>
          {isOwn &&
            (() => {
              let iconName: MessageStatusIconName;
              if (item.status === 'read' || item.status === 'delivered') {
                iconName = 'checkmark-done';
              } else {
                iconName = 'checkmark';
              }
              const iconColor =
                item.status === 'read'
                  ? colors.primary[500]
                  : colors.text.tertiary;
              return (
                <Ionicons
                  name={iconName}
                  size={14}
                  color={iconColor}
                  style={styles.statusIcon}
                />
              );
            })()}
        </View>
      </TouchableOpacity>
      {showMenuButton ? (
        <Interactive
          style={[styles.menuButton, { opacity: hovered ? 1 : 0 }]}
          onPress={openMessageMenu}
          accessibilityLabel={content('cases.moreActions')}
        >
          <Ionicons
            name="ellipsis-horizontal"
            size={16}
            color={colors.text.tertiary}
          />
        </Interactive>
      ) : null}
    </View>
  );
  const animatedMessageNode = animateIn ? (
    <Animated.View style={isOwn ? BUBBLE_IN_OWN : BUBBLE_IN_OTHER}>
      {messageNode}
    </Animated.View>
  ) : (
    messageNode
  );

  return invertCellVerticalOrder ? (
    <>
      {animatedMessageNode}
      {dateNode}
    </>
  ) : (
    <>
      {dateNode}
      {animatedMessageNode}
    </>
  );
}

export default ChatMessageItem;
