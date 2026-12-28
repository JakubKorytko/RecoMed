import React from 'react';
import { Text, View } from 'react-native';
import Animated, { BounceIn } from 'react-native-reanimated';
import { useTheme } from '@src/context/ThemeContext';
import { formatDateAndTime } from '@src/utils/formatters';
import useSpecialty from '@src/utils/useSpecialty';
import Avatar from '@components/Avatar';
import { useDataBank } from '@src/context/DataBankContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import Interactive from '@components/Interactive';
import styles from './styles';
import type { ConversationItemProps } from './types';

const ConversationItem = ({
  conversation,
  onPress,
  isActive,
}: ConversationItemProps) => {
  const { specialtyLine } = useSpecialty();
  const { colors } = useTheme();
  const { currentUser } = useDataBank();
  const { locale, content } = useContent();

  const otherParticipant =
    conversation.participants.find((p) => p.id !== currentUser?.id) ||
    conversation.participants[0];

  const isLastMessageValid = conversation.lastMessage !== undefined;
  const isCurrentUserIdValid = currentUser?.id !== undefined;
  const isLastMessageSenderCurrentUser =
    Number(conversation.lastMessage?.senderId) === Number(currentUser?.id);

  const isOwnMessage =
    Boolean(conversation.lastMessage?.isOwn) ||
    (isLastMessageValid &&
      isCurrentUserIdValid &&
      isLastMessageSenderCurrentUser);
  const hasUnread = conversation.unreadCount > 0;
  const hoverStyle = {
    backgroundColor: isActive
      ? withAlpha(colors.primary[500], 'soft')
      : colors.background.tertiary,
  };

  return (
    <Interactive
      style={[
        styles.container,
        {
          borderBottomColor: colors.border.default,
          backgroundColor: colors.background.card,
        },
        hasUnread && {
          backgroundColor: withAlpha(colors.primary[500], 'subtle'),
        },
        isActive && styles.activeContainer,
        isActive && {
          borderLeftColor: colors.primary[500],
          backgroundColor: withAlpha(colors.primary[500], 'subtle'),
        },
      ]}
      hoverStyle={hoverStyle}
      pressedScale={0.99}
      onPress={onPress}
    >
      <Avatar
        name={otherParticipant.name}
        uri={otherParticipant.avatar}
        size="lg"
        isOnline={otherParticipant.isOnline}
        showStatus
      />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text
            style={[
              styles.name,
              { color: colors.text.primary },
              hasUnread && styles.unreadName,
            ]}
          >
            {otherParticipant.name}
          </Text>
          <Text
            style={[
              styles.time,
              { color: colors.text.tertiary },
              hasUnread && { color: colors.primary[400] },
            ]}
          >
            {formatDateAndTime(conversation.updatedAt, 'messageTime', locale)}
          </Text>
        </View>
        <View style={styles.messageRow}>
          <Text
            style={[
              styles.message,
              { color: colors.text.secondary },
              hasUnread && { color: colors.text.primary },
            ]}
            numberOfLines={2}
          >
            {isOwnMessage && (
              <Text style={{ color: colors.text.tertiary }}>
                {content('common.you')}:{' '}
              </Text>
            )}
            {conversation.lastMessage?.content ||
              (conversation.lastMessage?.hasAttachments
                ? content('chat.attachmentPreview')
                : content('chat.noMessagesYet'))}
          </Text>
          {hasUnread && (
            <Animated.View
              key={conversation.unreadCount}
              entering={BounceIn.duration(400)}
              style={[
                styles.unreadBadge,
                { backgroundColor: colors.primary[500] },
              ]}
            >
              <Text style={styles.unreadCount}>
                {conversation.unreadCount > 9 ? '9+' : conversation.unreadCount}
              </Text>
            </Animated.View>
          )}
        </View>
        <Text style={[styles.role, { color: colors.text.tertiary }]}>
          {specialtyLine(
            otherParticipant.specialization,
            otherParticipant.hospital.split(' ')[0],
          )}
        </Text>
      </View>
    </Interactive>
  );
};

export default ConversationItem;
