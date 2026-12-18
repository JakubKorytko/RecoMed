import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { capitalize, formatDateAndTime } from '@src/utils/formatters';
import Avatar from '@components/Avatar';
import { useDataBank } from '@src/context/DataBankContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { ConversationItemProps } from './types';

const ConversationItem = ({
  conversation,
  onPress,
  isActive,
}: ConversationItemProps) => {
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

  return (
    <TouchableOpacity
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
      onPress={onPress}
      activeOpacity={0.7}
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
            {conversation.lastMessage?.content || content('chat.noMessagesYet')}
          </Text>
          {hasUnread && (
            <View
              style={[
                styles.unreadBadge,
                { backgroundColor: colors.primary[500] },
              ]}
            >
              <Text style={styles.unreadCount}>
                {conversation.unreadCount > 9 ? '9+' : conversation.unreadCount}
              </Text>
            </View>
          )}
        </View>
        <Text style={[styles.role, { color: colors.text.tertiary }]}>
          {capitalize(otherParticipant.specialization)} •{' '}
          {otherParticipant.hospital.split(' ')[0]}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default ConversationItem;
